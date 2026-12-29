<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/footer.php';

require_method('POST');
require_permission('footer', 'edit');
$input = json_input();

$given = is_array($input['settings'] ?? null) ? $input['settings'] : [];
$services = array_values(array_filter(is_array($input['services'] ?? null) ? $input['services'] : [], 'is_array'));
$social = array_values(array_filter(is_array($input['social'] ?? null) ? $input['social'] : [], 'is_array'));
if (count($services) > 20 || count($social) > 20) {
    fail('A list can hold 20 items at most', 422);
}

$settings = [];
foreach (FOOTER_FIELDS as $field => $max) {
    $settings[$field] = text_value($given, $field, $max);
}

foreach (FOOTER_TOGGLES as $toggle) {
    $settings[$toggle] = (int) !empty($given[$toggle]);
}

$errors = [];
if ($settings['email'] !== '' && !filter_var($settings['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Enter a valid email address';
if ($settings['phone'] !== '' && !preg_match('/^\+?[0-9 ()-]{6,}$/', $settings['phone'])) $errors['phone'] = 'Use numbers, spaces and dashes only';
foreach ($services as $i => $item) {
    if (text_value($item, 'label', 80) === '') $errors["service_$i"] = 'Enter a name';
    $link = text_value($item, 'link', 255);
    if ($link !== '' && !is_valid_link($link)) $errors["service_$i"] = 'Use a page such as /services, or a full https:// link';
}
foreach ($social as $i => $item) {
    $url = text_value($item, 'url', 255);
    if (text_value($item, 'title', 40) === '') $errors["social_title_$i"] = 'Enter a title';
    if ($url !== '' && !(preg_match('#^https?://#i', $url) && filter_var($url, FILTER_VALIDATE_URL))) {
        $errors["social_url_$i"] = 'Enter a full link starting with https://';
    }
}
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

db()->beginTransaction();
$columns = array_keys($settings);
db()->prepare('REPLACE INTO footer_settings (id, ' . implode(', ', $columns) . ') VALUES (1' . str_repeat(', ?', count($columns)) . ')')
    ->execute(array_values($settings));
db()->exec('DELETE FROM footer_services');
$insert = db()->prepare('INSERT INTO footer_services (label, link, sort_order, visible) VALUES (?, ?, ?, ?)');
foreach ($services as $i => $item) {
    $insert->execute([text_value($item, 'label', 80), text_value($item, 'link', 255) ?: '/services', $i + 1, (int) !empty($item['visible'])]);
}
db()->exec('DELETE FROM social_links');
$insert = db()->prepare('INSERT INTO social_links (title, url, sort_order) VALUES (?, ?, ?)');
foreach ($social as $i => $item) {
    $insert->execute([text_value($item, 'title', 40), text_value($item, 'url', 255), $i + 1]);
}
db()->commit();

json_response(['success' => true, 'message' => 'Footer saved', 'footer' => footer_data()]);
