<?php
// Multipart: "data" holds the form as JSON, "image" is an optional new photo.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/about.php';
require_once dirname(__DIR__, 2) . '/includes/upload.php';

require_method('POST');
require_permission('home', 'edit');
require_app_request();

$input = json_decode((string) ($_POST['data'] ?? ''), true);
if (!is_array($input)) {
    fail('The form could not be read. Reload the page and try again.', 422);
}
$given = is_array($input['settings'] ?? null) ? $input['settings'] : [];
$points = array_values(array_filter(is_array($input['points'] ?? null) ? $input['points'] : [], 'is_array'));
if (count($points) > 8) {
    fail('This section can hold 8 points at most', 422);
}

$settings = [];
foreach (ABOUT_FIELDS as $field => $max) {
    $settings[$field] = text_value($given, $field, $max);
}
foreach (ABOUT_TOGGLES as $toggle) {
    $settings[$toggle] = (int) !empty($given[$toggle]);
}

$errors = [];
if ($settings['label'] === '') $errors['label'] = 'Enter the section name';
if ($settings['show_section'] && $settings['title'] . $settings['highlight'] === '') $errors['title'] = 'Enter a heading';
$link = $settings['button_link'];
if ($settings['show_button'] && $settings['button_label'] === '') $errors['button_label'] = 'Enter the button text';
if (($settings['show_button'] || $link !== '') && !is_valid_link($link)) $errors['button_link'] = 'Use a page such as /about-us, or a full https:// link';
if ($settings['show_badge'] && $settings['badge_text'] === '') $errors['badge_text'] = 'Enter the badge text';
foreach ($points as $i => $point) {
    if (text_value($point, 'label', 40) === '') $errors["point_$i"] = 'Enter a name';
}
if (isset($_FILES['image']) && ($error = image_error($_FILES['image']))) $errors['image'] = $error;
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

$old = about_data()['settings']['image'];
$image = $old;
if (isset($_FILES['image'])) {
    $image = save_image($_FILES['image'], 'home');
}

db()->beginTransaction();
$values = $settings + ['image' => $image];
db()->prepare('REPLACE INTO about_settings (id, ' . implode(', ', array_keys($values)) . ') VALUES (1' . str_repeat(', ?', count($values)) . ')')
    ->execute(array_values($values));
db()->exec('DELETE FROM about_points');
$insert = db()->prepare('INSERT INTO about_points (label, summary, icon, sort_order, visible) VALUES (?, ?, ?, ?, ?)');
foreach ($points as $i => $point) {
    $icon = in_array($point['icon'] ?? '', ABOUT_ICONS, true) ? $point['icon'] : 'team';
    $insert->execute([text_value($point, 'label', 40), text_value($point, 'summary', 120), $icon, $i + 1, (int) !empty($point['visible'])]);
}
db()->commit();
if ($image !== $old) {
    delete_image($old);
}

json_response(['success' => true, 'message' => 'Section saved', 'about' => about_data()]);
