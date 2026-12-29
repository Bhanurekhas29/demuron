<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/floating.php';

require_method('POST');
require_permission('floating-icons', 'edit');
$input = json_input();
$given = is_array($input['settings'] ?? null) ? $input['settings'] : [];

$settings = [];
foreach (FLOATING_FIELDS as $field => $max) {
    $settings[$field] = text_value($given, $field, $max);
}
foreach (FLOATING_TOGGLES as $toggle) {
    $settings[$toggle] = (int) !empty($given[$toggle]);
}
// wa.me wants digits only, starting with the country code
$settings['whatsapp_number'] = preg_replace('/[\s()+-]/', '', $settings['whatsapp_number']);

$errors = [];
if (($settings['show_whatsapp'] || $settings['whatsapp_number'] !== '') && !preg_match('/^[1-9][0-9]{7,14}$/', $settings['whatsapp_number'])) {
    $errors['whatsapp_number'] = 'Enter the number with its country code, for example 971501234567';
}
if (($settings['show_call'] || $settings['phone'] !== '') && !preg_match('/^\+?[0-9 ()-]{6,}$/', $settings['phone'])) {
    $errors['phone'] = 'Enter a phone number using numbers, spaces and dashes only';
}
if (($settings['show_email'] || $settings['email'] !== '') && !filter_var($settings['email'], FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Enter a valid email address';
}
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

$columns = array_keys($settings);
db()->prepare('REPLACE INTO floating_settings (id, ' . implode(', ', $columns) . ') VALUES (1' . str_repeat(', ?', count($columns)) . ')')
    ->execute(array_values($settings));

json_response(['success' => true, 'message' => 'Floating icons saved', 'floating' => floating_data()]);
