<?php
// The "What We Do" section of the home page.
const WHATWEDO_FIELDS = ['label' => 40, 'title' => 60, 'highlight' => 60, 'description' => 300];
const WHATWEDO_TOGGLES = ['show_section', 'show_cards'];
const WHATWEDO_ICONS = ['worker', 'wrench', 'sofa', 'building', 'gear', 'hammer'];

function whatwedo_data(): array
{
    $row = db()->query('SELECT * FROM whatwedo_settings WHERE id = 1')->fetch() ?: [];
    $settings = [];
    foreach (WHATWEDO_FIELDS as $field => $max) {
        $settings[$field] = $row[$field] ?? '';
    }
    foreach (WHATWEDO_TOGGLES as $toggle) {
        $settings[$toggle] = (bool) ($row[$toggle] ?? true);
    }
    $cards = db()->query('SELECT id, title, summary, alt, icon, link, image, visible FROM whatwedo_cards ORDER BY sort_order, id')->fetchAll();
    foreach ($cards as &$card) {
        $card['visible'] = (bool) $card['visible'];
    }
    unset($card);
    return ['settings' => $settings, 'cards' => $cards];
}
