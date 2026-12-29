<?php
const FOOTER_FIELDS = [
    'description' => 400, 'links_heading' => 40, 'services_heading' => 40, 'contact_heading' => 40,
    'address_main' => 200, 'address_area' => 200, 'address_details' => 255,
    'phone' => 30, 'phone_note' => 30, 'email' => 190, 'email_subject' => 150, 'email_body' => 500,
];

// Whole sections that can be hidden from the website.
const FOOTER_TOGGLES = ['show_about', 'show_links', 'show_services', 'show_contact', 'show_social'];

function footer_data(): array
{
    $row = db()->query('SELECT * FROM footer_settings WHERE id = 1')->fetch() ?: [];
    $settings = [];
    foreach (FOOTER_FIELDS as $field => $max) {
        $settings[$field] = $row[$field] ?? '';
    }
    foreach (FOOTER_TOGGLES as $toggle) {
        $settings[$toggle] = (bool) ($row[$toggle] ?? true);
    }
    $services = db()->query('SELECT id, label, link, visible FROM footer_services ORDER BY sort_order, id')->fetchAll();
    foreach ($services as &$service) {
        $service['visible'] = (bool) $service['visible'];
    }
    unset($service);
    $social = db()->query('SELECT id, title, url FROM social_links ORDER BY sort_order, id')->fetchAll();
    return ['settings' => $settings, 'services' => $services, 'social' => $social];
}
