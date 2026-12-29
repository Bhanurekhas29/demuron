<?php
require_once dirname(__DIR__) . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;

function app_key(): string
{
    $key = base64_decode(env('APP_KEY'), true);
    if ($key === false || strlen($key) !== 32) {
        throw new RuntimeException('APP_KEY is missing from backend/.env');
    }
    return $key;
}

function encrypt_secret(string $plain): string
{
    $iv = random_bytes(12);
    $cipher = openssl_encrypt($plain, 'aes-256-gcm', app_key(), OPENSSL_RAW_DATA, $iv, $tag);
    return base64_encode($iv . $tag . $cipher);
}

function decrypt_secret(?string $stored): string
{
    $raw = base64_decode((string) $stored, true);
    if ($raw === false || strlen($raw) < 28) {
        return '';
    }
    $plain = openssl_decrypt(substr($raw, 28), 'aes-256-gcm', app_key(), OPENSSL_RAW_DATA, substr($raw, 0, 12), substr($raw, 12, 16));
    return $plain === false ? '' : $plain;
}

function email_settings(): array
{
    return db()->query('SELECT * FROM email_settings WHERE id = 1')->fetch() ?: [
        'provider' => 'gmail', 'smtp_host' => 'smtp.gmail.com', 'smtp_port' => 587,
        'encryption' => 'tls', 'email_id' => '', 'password_enc' => null, 'from_name' => SITE_NAME,
        'from_email' => '', 'reply_to' => '', 'notify_to' => '',
    ];
}

// A PHPMailer ready to send with the saved settings.
function configured_mailer(array $settings): PHPMailer
{
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $settings['smtp_host'];
    $mail->Port = (int) $settings['smtp_port'];
    $mail->SMTPAuth = true;
    $mail->Username = $settings['email_id'];
    $mail->Password = decrypt_secret($settings['password_enc']);
    $mail->SMTPSecure = $settings['encryption'] === 'ssl' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Timeout = 15;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($settings['from_email'] ?: $settings['email_id'], $settings['from_name'] ?: SITE_NAME);
    if ($settings['reply_to']) {
        $mail->addReplyTo($settings['reply_to']);
    }
    return $mail;
}
