<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/card_section.php';

require_method('GET');
require_permission('home');
json_response(['success' => true, 'section' => card_section_data((string) ($_GET['name'] ?? ''))]);
