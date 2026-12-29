<?php
// Public: the website contact form. Saves the enquiry, then tells the team by email.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/page_sections.php';

const ENQUIRIES_PER_HOUR = 5;

require_method('POST');
$input = json_input();
$form = page_section_data('contact-us', 'form');
if (!$form['settings']['show_section']) {
    fail('The contact form is not available right now.', 404);
}
$thanks = $form['settings']['success_message'];

// Hidden from people, so only a bot fills it in. It is told all went well and nothing is saved.
if (!empty($input['website'])) {
    json_response(['success' => true, 'message' => $thanks]);
}

$value = fn($key) => is_string($input[$key] ?? null) ? trim($input[$key]) : '';
$data = [];
foreach (['full_name', 'company_name', 'email', 'phone', 'service', 'project_location', 'message'] as $field) {
    $data[$field] = $value($field);
}
$data['message'] = str_replace("\r\n", "\n", $data['message']);
$length = fn($field, $min, $max) => mb_strlen($data[$field]) >= $min && mb_strlen($data[$field]) <= $max;
$digits = strlen(preg_replace('/\D/', '', $data['phone']));
$services = array_column(array_filter($form['cards'], fn($card) => $card['visible']), 'title');

$errors = [];
if (!$length('full_name', 2, 100) || !preg_match("/^[\p{L}\p{M} .'’\-]+$/u", $data['full_name'])) $errors['full_name'] = 'Please enter your full name.';
if (!$length('company_name', 2, 120)) $errors['company_name'] = 'Please enter your company name.';
if (!$length('email', 5, 190) || !filter_var($data['email'], FILTER_VALIDATE_EMAIL) || !preg_match('/@[^@]+\.[^@.]{2,}$/', $data['email'])) $errors['email'] = 'Please enter a valid email address.';
if (!preg_match('/^\+?[\d\s()\-]{7,30}$/', $data['phone']) || $digits < 7 || $digits > 15) $errors['phone'] = 'Please enter a valid phone number.';
if (!in_array($data['service'], $services, true)) $errors['service'] = 'Please select a service.';
if (!$length('project_location', 2, 120)) $errors['project_location'] = 'Please enter the project location.';
if (!$length('message', 10, 2000)) $errors['message'] = mb_strlen($data['message']) > 2000 ? 'Please keep the message under 2000 characters.' : 'Please write at least 10 characters.';
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields.', 'errors' => $errors], 422);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? '';
db()->exec('DELETE FROM enquiry_log WHERE created_at < NOW() - INTERVAL 1 DAY');
$count = db()->prepare('SELECT COUNT(*) FROM enquiry_log WHERE ip_address = ? AND created_at > NOW() - INTERVAL 1 HOUR');
$count->execute([$ip]);
if ($count->fetchColumn() >= ENQUIRIES_PER_HOUR) {
    fail('You have sent several enquiries already. Please try again in an hour.', 429);
}

db()->prepare('INSERT INTO enquiries (full_name, company_name, email, phone, service, project_location, message) VALUES (?, ?, ?, ?, ?, ?, ?)')
    ->execute(array_values($data));
db()->prepare('INSERT INTO enquiry_log (ip_address) VALUES (?)')->execute([$ip]);

// The enquiry is safe now: an email problem is only logged.
try {
    require_once dirname(__DIR__, 2) . '/includes/mailer.php';
    $settings = email_settings();
    $to = $settings['notify_to'] ?: $settings['from_email'];
    if ($to && $settings['email_id'] && $settings['password_enc']) {
        require_once dirname(__DIR__, 2) . '/includes/brand.php';
        require_once dirname(__DIR__, 2) . '/includes/enquiry_email.php';
        $brand = brand_settings();
        // The uploaded header logo, or the one that ships with the website
        $logo = dirname(__DIR__, 2) . '/' . $brand['header_logo'];
        if (!$brand['header_logo'] || !is_file($logo)) $logo = dirname(__DIR__, 3) . '/frontend/public/images/demuron-logo.png';
        $mail = configured_mailer($settings);
        // The team replies from their own program, so no customer Reply-To
        $mail->clearReplyTos();
        $mail->addAddress($to);
        $cid = is_file($logo) && $mail->addEmbeddedImage($logo, 'logo') ? 'cid:logo' : '';
        $message = enquiry_email($data, $brand['website_name'], date('d/m/Y ' . TIME_FORMAT), $cid);
        $mail->isHTML(true);
        $mail->Subject = $message['subject'];
        $mail->Body = $message['html'];
        $mail->AltBody = $message['text'];
        $mail->send();
    }
} catch (Throwable $e) {
    error_log('Enquiry email failed: ' . $e->getMessage());
}

json_response(['success' => true, 'message' => $thanks]);
