<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/header.php';

require_method('POST');
require_permission('header', 'edit');
$input = json_input();

$known = array_column(header_data()['menu'], 'page_key');
$menu = is_array($input['menu'] ?? null) ? $input['menu'] : [];
$keys = array_map(fn($item) => is_array($item) ? ($item['page_key'] ?? '') : '', $menu);
if (count($keys) !== count($known) || array_diff($known, $keys)) {
    fail('The menu list is out of date. Reload the page and try again.', 422);
}

$cta = is_array($input['cta'] ?? null) ? $input['cta'] : [];
$label = text_value($cta, 'label', 40);
$link = text_value($cta, 'link', 255);
$visible = !empty($cta['visible']);

$errors = [];
foreach ($menu as $item) {
    if (text_value($item, 'label', 40) === '') $errors['menu_' . $item['page_key']] = 'Enter a name';
}
if ($visible && $label === '') $errors['cta_label'] = 'Enter the button text';
$isPath = preg_match('#^/(?!/)[^\s\\\\]*$#', $link);
$isUrl = preg_match('#^https?://#i', $link) && filter_var($link, FILTER_VALIDATE_URL);
if (($visible || $link !== '') && !$isPath && !$isUrl) $errors['cta_link'] = 'Use a page such as /contact-us, or a full https:// link';
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

db()->beginTransaction();
$update = db()->prepare('UPDATE header_menu SET label = ?, visible = ?, sort_order = ? WHERE page_key = ?');
foreach (array_values($menu) as $index => $item) {
    $update->execute([text_value($item, 'label', 40), (int) !empty($item['visible']), $index + 1, $item['page_key']]);
}
db()->prepare('REPLACE INTO header_settings (id, cta_label, cta_link, cta_visible) VALUES (1, ?, ?, ?)')
    ->execute([$label, $link, (int) $visible]);
db()->commit();

json_response(['success' => true, 'message' => 'Header saved']);
