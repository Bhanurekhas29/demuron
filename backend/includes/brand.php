<?php
function brand_settings(): array
{
    $row = db()->query('SELECT * FROM brand_settings WHERE id = 1')->fetch() ?: [];
    return [
        'website_name' => $row['website_name'] ?? SITE_NAME,
        'slogan' => $row['slogan'] ?? 'Construction | Maintenance | Interior Fit-Out',
        'header_logo' => $row['header_logo'] ?? null,
        'footer_logo' => $row['footer_logo'] ?? null,
        'favicon' => $row['favicon'] ?? null,
        'logo_alt' => $row['logo_alt'] ?? '',
        'credit_enabled' => (bool) ($row['credit_enabled'] ?? false),
        'credit_company' => $row['credit_company'] ?? '',
        'credit_link' => $row['credit_link'] ?? '',
    ];
}

// The logo file for emails and Excel: the uploaded header logo, or the one that ships with the website
function brand_logo_path(?string $uploaded): ?string
{
    $root = dirname(__DIR__);
    $places = [
        dirname($root) . '/frontend/public/images/demuron-logo.png', // on this computer
        $root . '/images/demuron-logo.png',                          // on the hosted site
    ];
    // Excel and older mail apps cannot show WEBP, so that falls back to the bundled logo
    if ($uploaded && preg_match('/\.(png|jpg|gif)$/', $uploaded)) array_unshift($places, "$root/$uploaded");
    foreach ($places as $path) {
        if (is_file($path)) return $path;
    }
    return null;
}
