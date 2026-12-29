<?php
// Multipart: "data" holds the form as JSON, "image" is an optional new banner photo.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/hero.php';
require_once dirname(__DIR__, 2) . '/includes/upload.php';

require_method('POST');
require_permission('home', 'edit');
require_app_request();

$input = json_decode((string) ($_POST['data'] ?? ''), true);
if (!is_array($input)) {
    fail('The form could not be read. Reload the page and try again.', 422);
}
$given = is_array($input['settings'] ?? null) ? $input['settings'] : [];
$strip = array_values(array_filter(is_array($input['strip'] ?? null) ? $input['strip'] : [], 'is_array'));
if (count($strip) > 8) {
    fail('The bottom strip can hold 8 items at most', 422);
}

$settings = [];
foreach (HERO_FIELDS as $field => $max) {
    $settings[$field] = text_value($given, $field, $max);
}
foreach (HERO_TOGGLES as $toggle) {
    $settings[$toggle] = (int) !empty($given[$toggle]);
}

$errors = [];
if ($settings['show_hero'] && $settings['title_one'] . $settings['highlight_one'] === '') $errors['title_one'] = 'Enter a heading';
foreach (['one', 'two'] as $n) {
    $link = $settings["button_{$n}_link"];
    $shown = $settings["show_button_$n"];
    if ($shown && $settings["button_{$n}_label"] === '') $errors["button_{$n}_label"] = 'Enter the button text';
    if (($shown || $link !== '') && !is_valid_link($link)) $errors["button_{$n}_link"] = 'Use a page such as /services, or a full https:// link';
}
foreach ($strip as $i => $item) {
    if (text_value($item, 'label', 40) === '') $errors["strip_$i"] = 'Enter a name';
}
if (isset($_FILES['image']) && ($error = image_error($_FILES['image']))) $errors['image'] = $error;
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

$old = hero_data()['settings']['image'];
$image = $old;
if (isset($_FILES['image'])) {
    $image = save_image($_FILES['image'], 'home');
}

db()->beginTransaction();
$values = $settings + ['image' => $image];
db()->prepare('REPLACE INTO hero_settings (id, ' . implode(', ', array_keys($values)) . ') VALUES (1' . str_repeat(', ?', count($values)) . ')')
    ->execute(array_values($values));
db()->exec('DELETE FROM hero_strip');
$insert = db()->prepare('INSERT INTO hero_strip (label, icon, sort_order, visible) VALUES (?, ?, ?, ?)');
foreach ($strip as $i => $item) {
    $icon = in_array($item['icon'] ?? '', HERO_ICONS, true) ? $item['icon'] : 'gear';
    $insert->execute([text_value($item, 'label', 40), $icon, $i + 1, (int) !empty($item['visible'])]);
}
db()->commit();
if ($image !== $old) {
    delete_image($old);
}

json_response(['success' => true, 'message' => 'Home page saved', 'hero' => hero_data()]);
