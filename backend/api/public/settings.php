<?php
// Public: brand details used by the website and the admin panel.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/brand.php';

require_method('GET');
json_response(['success' => true, 'brand' => brand_settings()]);
