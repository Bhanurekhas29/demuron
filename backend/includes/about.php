<?php
// The "Who We Are" section of the home page.
const ABOUT_FIELDS = [
    'label' => 30, 'title' => 60, 'highlight' => 60, 'description' => 600,
    'button_label' => 40, 'button_link' => 255, 'badge_text' => 80, 'alt' => 150,
];
const ABOUT_TOGGLES = ['show_section', 'show_points', 'show_button', 'show_badge'];
const ABOUT_ICONS = ['team', 'shield', 'worker', 'handshake', 'gear', 'wrench', 'building'];

function about_data(): array
{
    $row = db()->query('SELECT * FROM about_settings WHERE id = 1')->fetch() ?: [];
    $settings = [];
    foreach (ABOUT_FIELDS as $field => $max) {
        $settings[$field] = $row[$field] ?? '';
    }
    foreach (ABOUT_TOGGLES as $toggle) {
        $settings[$toggle] = (bool) ($row[$toggle] ?? false);
    }
    $settings['image'] = $row['image'] ?? null;
    $points = db()->query('SELECT id, label, summary, icon, visible FROM about_points ORDER BY sort_order, id')->fetchAll();
    foreach ($points as &$point) {
        $point['visible'] = (bool) $point['visible'];
    }
    unset($point);
    return ['settings' => $settings, 'points' => $points];
}
