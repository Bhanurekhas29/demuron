<?php
// Multipart: "data" holds the form as JSON, "image" is the side photo, "card_<id>" a card photo.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/expertise.php';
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
if (count($cards) > 12) {
    fail('This section can hold 12 cards at most', 422);
}

$settings = [];
foreach (EXPERTISE_FIELDS as $field => $max) {
    $settings[$field] = text_value($given, $field, $max);
}
foreach (EXPERTISE_TOGGLES as $toggle) {
    $settings[$toggle] = (int) !empty($given[$toggle]);
}

$errors = [];
if ($settings['label'] === '') $errors['label'] = 'Enter the section name';
if ($settings['show_section'] && $settings['title'] . $settings['highlight'] === '') $errors['title'] = 'Enter a heading';
if (isset($_FILES['image']) && ($error = image_error($_FILES['image']))) $errors['image'] = $error;
$fileFor = fn(array $card) => $_FILES['card_' . ($card['id'] ?? '')] ?? null;
foreach ($cards as $i => $card) {
    if (text_value($card, 'title', 40) === '') $errors["card_$i"] = 'Enter a name';
    if (($file = $fileFor($card)) && ($error = image_error($file))) $errors["card_image_$i"] = $error;
}
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

// Image paths come from the database, never from the browser.
$old = expertise_data();
$oldImages = array_column($old['cards'], 'image', 'id');
$image = isset($_FILES['image']) ? save_image($_FILES['image'], 'home') : $old['settings']['image'];
$rows = [];
foreach ($cards as $card) {
    $file = $fileFor($card);
    $rows[] = [
        text_value($card, 'title', 40),
        in_array($card['icon'] ?? '', EXPERTISE_ICONS, true) ? $card['icon'] : 'gear',
        in_array($card['color'] ?? '', EXPERTISE_COLORS, true) ? $card['color'] : 'sky',
        $file ? save_image($file, 'home') : ($oldImages[$card['id'] ?? ''] ?? null),
        count($rows) + 1,
        (int) !empty($card['visible']),
        text_value($card, 'summary', 120),
        text_value($card, 'alt', 150),
    ];
}

db()->beginTransaction();
$values = $settings + ['image' => $image];
db()->prepare('REPLACE INTO expertise_settings (id, ' . implode(', ', array_keys($values)) . ') VALUES (1' . str_repeat(', ?', count($values)) . ')')
    ->execute(array_values($values));
db()->exec('DELETE FROM expertise_cards');
$insert = db()->prepare('INSERT INTO expertise_cards (title, icon, color, image, sort_order, visible, summary, alt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
foreach ($rows as $row) {
    $insert->execute($row);
}
db()->commit();

// Remove photos nothing uses any more
$kept = array_merge([$image], array_column($rows, 3));
foreach (array_filter(array_merge([$old['settings']['image']], $oldImages)) as $path) {
    if (!in_array($path, $kept, true)) {
        delete_image($path);
    }
}

json_response(['success' => true, 'message' => 'Section saved', 'expertise' => expertise_data()]);
