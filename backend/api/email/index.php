<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/mailer.php';

require_method('GET');
require_super_admin();
$settings = email_settings();
$settings['has_password'] = !empty($settings['password_enc']);
unset($settings['password_enc'], $settings['id']); // the password never goes to the browser
json_response(['success' => true, 'settings' => $settings]);
