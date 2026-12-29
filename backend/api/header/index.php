<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/header.php';

require_method('GET');
require_permission('header');
json_response(['success' => true, 'header' => header_data()]);
