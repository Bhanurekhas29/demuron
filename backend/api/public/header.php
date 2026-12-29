<?php
// Public: the website header. Hidden items are left out.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/header.php';

require_method('GET');
$data = header_data();
$data['menu'] = array_values(array_filter($data['menu'], fn($item) => $item['visible']));
if (!$data['cta']['visible']) {
    $data['cta'] = null;
}
json_response(['success' => true, 'header' => $data]);
