<?php
// Public: the hero banner on the home page. Hidden parts are left out.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/hero.php';

require_method('GET');
$data = hero_data();
if (!$data['settings']['show_hero']) {
    json_response(['success' => true, 'hero' => null]);
}
$data['strip'] = $data['settings']['show_strip']
    ? array_values(array_filter($data['strip'], fn($item) => $item['visible']))
    : [];
json_response(['success' => true, 'hero' => $data]);
