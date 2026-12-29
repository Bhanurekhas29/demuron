<?php
const HERO_FIELDS = [
    'title_one' => 60, 'highlight_one' => 60, 'title_two' => 60, 'highlight_two' => 60, 'description' => 400,
    'eyebrow' => 80, 'alt' => 150, 'corner_text' => 150, 'button_one_label' => 40, 'button_one_link' => 255,
    'button_two_label' => 40, 'button_two_link' => 255,
];
const HERO_TOGGLES = ['show_hero', 'show_button_one', 'show_button_two', 'show_corner', 'show_strip'];
const HERO_ICONS = ['gear', 'worker', 'wrench', 'building'];

function hero_data(): array
{
    $row = db()->query('SELECT * FROM hero_settings WHERE id = 1')->fetch() ?: [];
    $settings = [];
    foreach (HERO_FIELDS as $field => $max) {
        $settings[$field] = $row[$field] ?? '';
    }
    foreach (HERO_TOGGLES as $toggle) {
        $settings[$toggle] = (bool) ($row[$toggle] ?? true);
    }
    $settings['image'] = $row['image'] ?? null;
    $strip = db()->query('SELECT id, label, icon, visible FROM hero_strip ORDER BY sort_order, id')->fetchAll();
    foreach ($strip as &$item) {
        $item['visible'] = (bool) $item['visible'];
    }
    unset($item);
    return ['settings' => $settings, 'strip' => $strip];
}
