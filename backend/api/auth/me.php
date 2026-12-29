<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('GET');
json_response(['success' => true, 'admin' => require_admin()]);
