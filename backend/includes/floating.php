<?php
// The floating WhatsApp, call and email buttons.
const FLOATING_FIELDS = [
    'whatsapp_number' => 20, 'whatsapp_message' => 500, 'phone' => 30,
    'email' => 190, 'email_subject' => 150, 'email_body' => 500,
];
const FLOATING_TOGGLES = ['show_whatsapp', 'show_call', 'show_email'];

function floating_data(): array
{
    $row = db()->query('SELECT * FROM floating_settings WHERE id = 1')->fetch() ?: [];
    $settings = [];
    foreach (FLOATING_FIELDS as $field => $max) {
        $settings[$field] = $row[$field] ?? '';
    }
    foreach (FLOATING_TOGGLES as $toggle) {
        $settings[$toggle] = (bool) ($row[$toggle] ?? false);
    }
    return $settings;
}
