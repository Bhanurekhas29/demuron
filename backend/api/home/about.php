<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/about.php';

require_method('GET');
require_permission('home');
json_response(['success' => true, 'about' => about_data()]);
