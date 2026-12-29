<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/page_sections.php';

require_method('GET');
$page = (string) ($_GET['page'] ?? '');
$name = (string) ($_GET['name'] ?? '');
page_section($page, $name);
require_permission($page);
json_response(['success' => true, 'section' => page_section_data($page, $name)]);
