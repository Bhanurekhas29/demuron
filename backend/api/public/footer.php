<?php
// Public: the website footer. Hidden services and links without a URL are left out.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/footer.php';

require_method('GET');
$data = footer_data();
$data['services'] = array_values(array_filter($data['services'], fn($item) => $item['visible']));
$data['social'] = array_values(array_filter($data['social'], fn($item) => $item['url'] !== ''));
if (!$data['settings']['show_services']) $data['services'] = [];
if (!$data['settings']['show_social']) $data['social'] = [];
json_response(['success' => true, 'footer' => $data]);
