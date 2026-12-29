<?php
// Multipart: "data" holds the form as JSON, "card_<id>" is a new card photo.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/whatwedo.php';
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
if (count($cards) > 6) {
    fail('This section can hold 6 cards at most', 422);
}

$settings = [];
foreach (WHATWEDO_FIELDS as $field => $max) {
    $settings[$field] = text_value($given, $field, $max);
}
foreach (WHATWEDO_TOGGLES as $toggle) {
    $settings[$toggle] = (int) !empty($given[$toggle]);
}

$errors = [];
if ($settings['label'] === '') $errors['label'] = 'Enter the section name';
if ($settings['show_section'] && $settings['title'] . $settings['highlight'] === '') $errors['title'] = 'Enter a heading';
$fileFor = fn(array $card) => $_FILES['card_' . ($card['id'] ?? '')] ?? null;
foreach ($cards as $i => $card) {
    if (text_value($card, 'title', 60) === '') $errors["card_$i"] = 'Enter a name';
    if (!is_valid_link(text_value($card, 'link', 255))) $errors["card_link_$i"] = 'Use a page such as /services, or a full https:// link';
    if (($file = $fileFor($card)) && ($error = image_error($file))) $errors["card_image_$i"] = $error;
}
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

// Image paths come from the database, never from the browser.
$oldImages = array_column(whatwedo_data()['cards'], 'image', 'id');
$rows = [];
foreach ($cards as $card) {
    $file = $fileFor($card);
    $rows[] = [
        text_value($card, 'title', 60),
        text_value($card, 'summary', 160),
        in_array($card['icon'] ?? '', WHATWEDO_ICONS, true) ? $card['icon'] : 'worker',
        text_value($card, 'link', 255),
        $file ? save_image($file, 'home') : ($oldImages[$card['id'] ?? ''] ?? null),
        count($rows) + 1,
        (int) !empty($card['visible']),
        text_value($card, 'alt', 150),
    ];
}

db()->beginTransaction();
db()->prepare('REPLACE INTO whatwedo_settings (id, ' . implode(', ', array_keys($settings)) . ') VALUES (1' . str_repeat(', ?', count($settings)) . ')')
    ->execute(array_values($settings));
db()->exec('DELETE FROM whatwedo_cards');
$insert = db()->prepare('INSERT INTO whatwedo_cards (title, summary, icon, link, image, sort_order, visible, alt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
foreach ($rows as $row) {
    $insert->execute($row);
}
db()->commit();

// Remove photos nothing uses any more
foreach (array_diff(array_filter($oldImages), array_column($rows, 4)) as $path) {
    delete_image($path);
}

json_response(['success' => true, 'message' => 'Section saved', 'whatwedo' => whatwedo_data()]);
