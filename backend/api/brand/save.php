<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/brand.php';
require_once dirname(__DIR__, 2) . '/includes/upload.php';

require_method('POST');
require_super_admin();
require_app_request();

$old = brand_settings();
$name = text_value($_POST, 'website_name', 100);
$slogan = text_value($_POST, 'slogan', 150);
$logoAlt = text_value($_POST, 'logo_alt', 150);
$creditOn = ($_POST['credit_enabled'] ?? '') === '1';
$company = text_value($_POST, 'credit_company', 100);
$link = text_value($_POST, 'credit_link', 255);

$errors = [];
if ($name === '') $errors['website_name'] = 'Enter the website name';
if ($creditOn && $company === '') $errors['credit_company'] = 'Enter the company name';
if ($creditOn && !(filter_var($link, FILTER_VALIDATE_URL) && preg_match('#^https?://#i', $link))) {
    $errors['credit_link'] = 'Enter a full link starting with https://';
}
$slots = ['header_logo', 'footer_logo', 'favicon'];
foreach ($slots as $slot) {
    if (isset($_FILES[$slot]) && ($error = image_error($_FILES[$slot]))) $errors[$slot] = $error;
}
if ($errors) {
    json_response(['success' => false, 'message' => 'Please correct the marked fields', 'errors' => $errors], 422);
}

$paths = [];
$obsolete = [];
foreach ($slots as $slot) {
    $paths[$slot] = $old[$slot];
    if (isset($_FILES[$slot])) {
        $paths[$slot] = save_image($_FILES[$slot], 'brand');
        $obsolete[] = $old[$slot];
    } elseif (($_POST["remove_$slot"] ?? '') === '1') {
        $paths[$slot] = null;
        $obsolete[] = $old[$slot];
    }
}

db()->prepare('REPLACE INTO brand_settings (id, website_name, slogan, header_logo, footer_logo, favicon, credit_enabled, credit_company, credit_link, logo_alt) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    ->execute([$name, $slogan, $paths['header_logo'], $paths['footer_logo'], $paths['favicon'], (int) $creditOn, $company, $link, $logoAlt]);
array_map('delete_image', $obsolete);

json_response(['success' => true, 'message' => 'Brand settings saved', 'brand' => brand_settings()]);
