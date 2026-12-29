<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST');
json_input();
$_SESSION = [];
$params = session_get_cookie_params();
unset($params['lifetime']);
setcookie(session_name(), '', ['expires' => 1] + $params);
session_destroy();

json_response(['success' => true]);
