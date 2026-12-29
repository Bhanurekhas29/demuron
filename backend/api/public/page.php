<?php
// Public: every section of one page. Hidden sections and cards are left out.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/page_sections.php';

require_method('GET');
$page = (string) ($_GET['page'] ?? '');
if (!isset(PAGE_SECTIONS[$page])) {
    fail('Unknown page', 404);
}
$sections = [];
foreach (array_keys(PAGE_SECTIONS[$page]) as $name) {
    $data = page_section_data($page, $name);
    if (!$data['settings']['show_section']) {
        continue;
    }
    $data['cards'] = ($data['settings']['show_cards'] ?? ($page === 'contact-us'))
        ? array_values(array_filter($data['cards'], fn($card) => $card['visible']))
        : [];
    $sections[$name] = $data;
}
json_response(['success' => true, 'sections' => (object) $sections]);
