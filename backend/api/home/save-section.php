<?php
// Multipart: "data" holds the form as JSON, "image" a new background, "card_<id>" a new card picture.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/card_section.php';
require_once dirname(__DIR__, 2) . '/includes/upload.php';

require_method('POST');
require_permission('home', 'edit');
require_app_request();

$name = (string) ($_GET['name'] ?? '');
$config = card_section($name);
$input = json_decode((string) ($_POST['data'] ?? ''), true);
if (!is_array($input)) {
    fail('The form could not be read. Reload the page and try again.', 422);
}
$given = is_array($input['settings'] ?? null) ? $input['settings'] : [];
$cards = array_values(array_filter(is_array($input['cards'] ?? null) ? $input['cards'] : [], 'is_array'));
if (count($cards) > $config['max']) {
    fail("This section can hold {$config['max']} items at most", 422);
}

$settings = [];
foreach ($config['fields'] as $field => $max) {
    $settings[$field] = text_value($given, $field, $max);
}
foreach ($config['toggles'] as $toggle) {
    $settings[$toggle] = (int) !empty($given[$toggle]);
}

$errors = [];
if (isset($settings['label']) && $settings['label'] === '') $errors['label'] = 'Enter the section name';
if ($settings['show_section'] && $settings['title'] . $settings['highlight'] === '') $errors['title'] = 'Enter a heading';
foreach (['button', 'button2'] as $button) {
    if (!isset($settings["{$button}_link"])) continue;
    $link = $settings["{$button}_link"];
    $shown = $settings["show_{$button}"];
    if ($shown && $settings["{$button}_label"] === '') $errors["{$button}_label"] = 'Enter the button text';
    if (($shown || $link !== '') && !is_valid_link($link)) $errors["{$button}_link"] = 'Use a page such as /services, or a full https:// link';
}
$fileFor = fn(array $card) => $_FILES['card_' . ($card['id'] ?? '')] ?? null;
foreach ($cards as $i => $card) {
    if (text_value($card, 'title', $config['row_fields']['title']) === '') $errors["card_$i"] = 'Enter a name';
    if (($file = $fileFor($card)) && ($error = image_error($file))) $errors["card_image_$i"] = $error;
}
if (isset($_FILES['image']) && ($error = image_error($_FILES['image']))) $errors['image'] = $error;
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

// Image paths come from the database, never from the browser.
$old = card_section_data($name);
$oldImages = array_column($old['cards'], 'image', 'id');
if (!empty($config['from_projects'])) {
    $cards = $oldImages = [];
}
if ($config['background']) {
    $settings['image'] = isset($_FILES['image']) ? save_image($_FILES['image'], 'home') : $old['settings']['image'];
}
$rows = [];
foreach ($cards as $card) {
    $file = $fileFor($card);
    $row = [];
    foreach ($config['row_fields'] as $field => $max) {
        $row[$field] = text_value($card, $field, $max);
    }
    $row['image'] = $file ? save_image($file, 'home') : ($oldImages[$card['id'] ?? ''] ?? null);
    $row['sort_order'] = count($rows) + 1;
    $row['visible'] = (int) !empty($card['visible']);
    $rows[] = $row;
}

$placeholders = fn(array $values) => implode(', ', array_fill(0, count($values), '?'));
db()->beginTransaction();
db()->prepare("REPLACE INTO {$config['settings']} (id, " . implode(', ', array_keys($settings)) . ') VALUES (1, ' . $placeholders($settings) . ')')
    ->execute(array_values($settings));
if (empty($config['from_projects'])) {
    db()->exec("DELETE FROM {$config['rows']}");
}
foreach ($rows as $row) {
    db()->prepare("INSERT INTO {$config['rows']} (" . implode(', ', array_keys($row)) . ') VALUES (' . $placeholders($row) . ')')
        ->execute(array_values($row));
}
db()->commit();

// Remove pictures nothing uses any more
$kept = array_merge([$settings['image'] ?? null], array_column($rows, 'image'));
foreach (array_filter(array_merge([$old['settings']['image'] ?? null], $oldImages)) as $path) {
    if (!in_array($path, $kept, true)) {
        delete_image($path);
    }
}

json_response(['success' => true, 'message' => 'Section saved', 'section' => card_section_data($name)]);
