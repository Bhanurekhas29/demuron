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
        'credit_enabled' => (bool) ($row['credit_enabled'] ?? false),
        'credit_company' => $row['credit_company'] ?? '',
        'credit_link' => $row['credit_link'] ?? '',
    ];
}
