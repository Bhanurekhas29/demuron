<?php
// Public: the "Who We Are" section. Hidden parts are left out.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/about.php';

require_method('GET');
$data = about_data();
if (!$data['settings']['show_section']) {
    json_response(['success' => true, 'about' => null]);
}
$data['points'] = $data['settings']['show_points']
    ? array_values(array_filter($data['points'], fn($point) => $point['visible']))
    : [];
json_response(['success' => true, 'about' => $data]);
