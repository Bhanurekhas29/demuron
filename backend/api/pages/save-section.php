<?php
// Multipart: "data" holds the form as JSON, "image" and "card_image2" are optional new pictures.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/page_sections.php';
require_once dirname(__DIR__, 2) . '/includes/upload.php';

require_method('POST');
$page = (string) ($_GET['page'] ?? '');
$name = (string) ($_GET['name'] ?? '');
$config = page_section($page, $name);
require_permission($page, 'edit');
require_app_request();

$input = json_decode((string) ($_POST['data'] ?? ''), true);
if (!is_array($input)) {
    fail('The form could not be read. Reload the page and try again.', 422);
}
$given = is_array($input['settings'] ?? null) ? $input['settings'] : [];
$cards = $config['cards'] ? array_values(array_filter(is_array($input['cards'] ?? null) ? $input['cards'] : [], 'is_array')) : [];
if (count($cards) > $config['cards']) {
    fail("This section can hold {$config['cards']} cards at most", 422);
}

$settings = [];
foreach ($config['fields'] as $field => $max) {
    $settings[$field] = str_replace("\r\n", "\n", text_value($given, $field, $max));
}
foreach ($config['toggles'] as $toggle) {
    $settings[$toggle] = !empty($given[$toggle]);
}

$errors = [];
if ($settings['show_section'] && isset($settings['title']) && $settings['title'] === '') $errors['title'] = 'Enter a heading';
foreach (['button', 'button2'] as $button) {
    if (!isset($settings["{$button}_link"])) continue;
    $link = $settings["{$button}_link"];
    $shown = $settings["show_{$button}"];
    if ($shown && $settings["{$button}_label"] === '') $errors["{$button}_label"] = 'Enter the button text';
    if (($shown || $link !== '') && !is_valid_link($link)) $errors["{$button}_link"] = 'Use a page such as /services, or a full https:// link';
}
foreach ($cards as $i => $card) {
    if (text_value($card, 'title', $config['card_title'] ?? 80) === '') $errors["card_$i"] = 'Enter a name';
    $link = text_value($card, 'button_link', 255);
    if ((text_value($card, 'button_label', 40) !== '' || $link !== '') && !is_valid_link($link)) {
        $errors["card_$i"] = 'For the button link use a page such as /services, or a full https:// link';
    }
    $file = $_FILES['card_' . ($card['id'] ?? '')] ?? null;
    if ($file && ($error = image_error($file))) $errors["card_image_$i"] = $error;
}
// The home page has room for a few projects only, counted across all project groups
if ($page === 'projects' && $config['cards']) {
    $others = db()->prepare('SELECT COUNT(*) FROM page_cards WHERE page = ? AND section <> ? AND featured = 1');
    $others->execute([$page, $name]);
    $ticked = count(array_filter($cards, fn($card) => !empty($card['featured'])));
    if ($ticked && $others->fetchColumn() + $ticked > HOME_PROJECTS) {
        fail('Only ' . HOME_PROJECTS . ' projects can show on the Home page. Untick one first.', 422);
    }
}
$uploads = ['image' => 'image', 'image2' => 'card_image2'];
foreach ($config['images'] as $image) {
    $file = $_FILES[$uploads[$image]] ?? null;
    if ($file && ($error = image_error($file))) $errors[$image] = $error;
}
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

// Picture paths come from the database, never from the browser.
$before = page_section_data($page, $name);
$old = $before['settings'];
$oldImages = array_column($before['cards'], 'image', 'id');
foreach ($config['images'] as $image) {
    $file = $_FILES[$uploads[$image]] ?? null;
    $settings[$image] = $file ? save_image($file, $page) : $old[$image];
}

$kept = [];
db()->beginTransaction();
db()->prepare('REPLACE INTO page_sections (page, name, data) VALUES (?, ?, ?)')
    ->execute([$page, $name, json_encode($settings, JSON_UNESCAPED_UNICODE)]);
if ($config['cards']) {
    db()->prepare('DELETE FROM page_cards WHERE page = ? AND section = ?')->execute([$page, $name]);
    $insert = db()->prepare('INSERT INTO page_cards (page, section, title, summary, icon, color, image, anchor, sort_order, visible, featured, alt, intro, button_label, button_link) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    foreach ($cards as $i => $card) {
        // A new picture, or the one this card already had
        $file = $_FILES['card_' . ($card['id'] ?? '')] ?? null;
        $picture = $file ? save_image($file, $page) : ($oldImages[$card['id'] ?? ''] ?? null);
        $kept[] = $picture;
        // The anchor lets other pages link straight to this card
        $anchor = text_value($card, 'anchor', 60) ?: text_value($card, 'title', 60);
        $anchor = trim(preg_replace('/[^a-z0-9]+/', '-', strtolower($anchor)), '-');
        $insert->execute([$page, $name, text_value($card, 'title', $config['card_title'] ?? 80), str_replace("\r\n", "\n", text_value($card, 'summary', 1200)),
            text_value($card, 'icon', 20), text_value($card, 'color', 10), $picture, $anchor, $i + 1, (int) !empty($card['visible']), (int) !empty($card['featured']), text_value($card, 'alt', 150),
            text_value($card, 'intro', 300), text_value($card, 'button_label', 40), text_value($card, 'button_link', 255)]);
    }
}
db()->commit();
// Remove pictures nothing uses any more
foreach ($config['images'] as $image) {
    if ($settings[$image] !== $old[$image]) delete_image($old[$image]);
}
foreach (array_filter($oldImages) as $path) {
    if (!in_array($path, $kept, true)) delete_image($path);
}

json_response(['success' => true, 'message' => 'Section saved', 'section' => page_section_data($page, $name)]);
