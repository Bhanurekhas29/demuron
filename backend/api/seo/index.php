<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('GET');
require_super_admin();
$pages = [];
foreach (db()->query('SELECT page_key, meta_title, meta_description, primary_keywords, secondary_keywords FROM seo_settings')->fetchAll() as $row) {
    $pages[$row['page_key']] = $row;
}
json_response(['success' => true, 'pages' => (object) $pages]);
