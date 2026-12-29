<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST');
require_super_admin();
$input = json_input();
$page = (string) ($input['page_key'] ?? '');
if (!in_array($page, SEO_PAGES, true)) {
    fail('Unknown page', 422);
}
db()->prepare('REPLACE INTO seo_settings (page_key, meta_title, meta_description, primary_keywords, secondary_keywords) VALUES (?, ?, ?, ?, ?)')
    ->execute([
        $page,
        text_value($input, 'meta_title', 120),
        text_value($input, 'meta_description', 320),
        text_value($input, 'primary_keywords', 500),
        text_value($input, 'secondary_keywords', 500),
    ]);
json_response(['success' => true, 'message' => 'SEO settings saved']);
