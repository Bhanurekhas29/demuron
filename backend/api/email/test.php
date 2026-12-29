<?php
// Sends one sample message with the saved settings.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/mailer.php';

require_method('POST');
require_super_admin();
$to = text_value(json_input(), 'to', 190);
if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
    fail('Enter the address to send the test to', 422);
}
$settings = email_settings();
if (!$settings['email_id'] || !$settings['password_enc'] || !$settings['smtp_host']) {
    fail('Save the SMTP host, email ID and password first', 422);
}
session_write_close(); // sending can take a while

try {
    $mail = configured_mailer($settings);
    $mail->addAddress($to);
    $mail->Subject = 'Test email from ' . ($settings['from_name'] ?: SITE_NAME);
    $mail->Body = 'This is a test message. Your email settings are working.';
    $mail->send();
} catch (PHPMailer\PHPMailer\Exception $e) {
    fail('Could not send: ' . mb_substr(strip_tags($e->getMessage()), 0, 300), 422);
}
json_response(['success' => true, 'message' => 'Test email sent. Check the inbox and the spam folder.']);
