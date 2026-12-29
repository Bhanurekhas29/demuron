<?php
// Multipart: "data" holds the form as JSON, "image" is an optional new background.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/advantage.php';
require_once dirname(__DIR__, 2) . '/includes/upload.php';

require_method('POST');
require_permission('home', 'edit');
require_app_request();

$input = json_decode((string) ($_POST['data'] ?? ''), true);
if (!is_array($input)) {
    fail('The form could not be read. Reload the page and try again.', 422);
}
$given = is_array($input['settings'] ?? null) ? $input['settings'] : [];
$cards = array_values(array_filter(is_array($input['cards'] ?? null) ? $input['cards'] : [], 'is_array'));
if (count($cards) > 8) {
    fail('This section can hold 8 cards at most', 422);
}

$settings = [];
foreach (ADVANTAGE_FIELDS as $field => $max) {
    $settings[$field] = text_value($given, $field, $max);
}
foreach (ADVANTAGE_TOGGLES as $toggle) {
    $settings[$toggle] = (int) !empty($given[$toggle]);
}

$errors = [];
if ($settings['label'] === '') $errors['label'] = 'Enter the section name';
if ($settings['show_section'] && $settings['title'] . $settings['highlight'] === '') $errors['title'] = 'Enter a heading';
$link = $settings['button_link'];
if ($settings['show_button'] && $settings['button_label'] === '') $errors['button_label'] = 'Enter the button text';
if (($settings['show_button'] || $link !== '') && !is_valid_link($link)) $errors['button_link'] = 'Use a page such as /about-us, or a full https:// link';
foreach ($cards as $i => $card) {
    if (text_value($card, 'title', 60) === '') $errors["card_$i"] = 'Enter a name';
}
if (isset($_FILES['image']) && ($error = image_error($_FILES['image']))) $errors['image'] = $error;
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

$old = advantage_data()['settings']['image'];
$image = isset($_FILES['image']) ? save_image($_FILES['image'], 'home') : $old;

db()->beginTransaction();
$values = $settings + ['image' => $image];
db()->prepare('REPLACE INTO advantage_settings (id, ' . implode(', ', array_keys($values)) . ') VALUES (1' . str_repeat(', ?', count($values)) . ')')
    ->execute(array_values($values));
db()->exec('DELETE FROM advantage_cards');
$insert = db()->prepare('INSERT INTO advantage_cards (title, summary, icon, color, sort_order, visible) VALUES (?, ?, ?, ?, ?, ?)');
foreach ($cards as $i => $card) {
    $insert->execute([
        text_value($card, 'title', 60),
        text_value($card, 'summary', 160),
        in_array($card['icon'] ?? '', ADVANTAGE_ICONS, true) ? $card['icon'] : 'team',
        in_array($card['color'] ?? '', ADVANTAGE_COLORS, true) ? $card['color'] : 'navy',
        $i + 1,
        (int) !empty($card['visible']),
    ]);
}
db()->commit();
if ($image !== $old) {
    delete_image($old);
}

json_response(['success' => true, 'message' => 'Section saved', 'advantage' => advantage_data()]);
