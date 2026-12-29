<?php
// Public: meta tags for one page. Empty values fall back to the website name.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/brand.php';

require_method('GET');
$page = (string) ($_GET['page'] ?? '');
if (!in_array($page, SEO_PAGES, true)) {
    fail('Unknown page', 404);
}
$stmt = db()->prepare('SELECT meta_title, meta_description, primary_keywords, secondary_keywords FROM seo_settings WHERE page_key = ?');
$stmt->execute([$page]);
$row = $stmt->fetch() ?: [];
$name = brand_settings()['website_name'];
$seo = [];
foreach (['meta_title', 'meta_description', 'primary_keywords', 'secondary_keywords'] as $field) {
    $seo[$field] = ($row[$field] ?? '') !== '' ? $row[$field] : $name;
}

json_response(['success' => true, 'seo' => $seo]);
