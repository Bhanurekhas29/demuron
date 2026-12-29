<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/floating.php';

require_method('GET');
require_permission('floating-icons');
json_response(['success' => true, 'floating' => floating_data()]);
