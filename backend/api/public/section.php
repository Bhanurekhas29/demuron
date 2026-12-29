<?php
// Public: a card section of the home page. Hidden parts are left out.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/card_section.php';

require_method('GET');
$data = card_section_data((string) ($_GET['name'] ?? ''));
if (!$data['settings']['show_section']) {
    json_response(['success' => true, 'section' => null]);
}
$data['cards'] = $data['settings']['show_cards']
    ? array_values(array_filter($data['cards'], fn($card) => $card['visible']))
    : [];
json_response(['success' => true, 'section' => $data]);
