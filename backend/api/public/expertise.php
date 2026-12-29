<?php
// Public: the "Our Technical Expertise" section. Hidden parts are left out.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/expertise.php';

require_method('GET');
$data = expertise_data();
if (!$data['settings']['show_section']) {
    json_response(['success' => true, 'expertise' => null]);
}
if (!$data['settings']['show_photo']) {
    $data['settings']['image'] = null;
}
$data['cards'] = $data['settings']['show_cards']
    ? array_values(array_filter($data['cards'], fn($card) => $card['visible']))
    : [];
json_response(['success' => true, 'expertise' => $data]);
