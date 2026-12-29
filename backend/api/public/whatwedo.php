<?php
// Public: the "What We Do" section. Hidden parts are left out.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/whatwedo.php';

require_method('GET');
$data = whatwedo_data();
if (!$data['settings']['show_section']) {
    json_response(['success' => true, 'whatwedo' => null]);
}
$data['cards'] = $data['settings']['show_cards']
    ? array_values(array_filter($data['cards'], fn($card) => $card['visible']))
    : [];
json_response(['success' => true, 'whatwedo' => $data]);
