<?php
// The "Our Technical Expertise" section of the home page.
const EXPERTISE_FIELDS = ['label' => 40, 'title' => 60, 'highlight' => 60, 'description' => 400, 'alt' => 150];
const EXPERTISE_TOGGLES = ['show_section', 'show_photo', 'show_cards'];
const EXPERTISE_ICONS = ['snowflake', 'wrench', 'bolt', 'brick', 'hammer', 'fan', 'gear', 'worker'];
const EXPERTISE_COLORS = ['sky', 'orange', 'navy'];

function expertise_data(): array
{
    $row = db()->query('SELECT * FROM expertise_settings WHERE id = 1')->fetch() ?: [];
    $settings = [];
    foreach (EXPERTISE_FIELDS as $field => $max) {
        $settings[$field] = $row[$field] ?? '';
    }
    foreach (EXPERTISE_TOGGLES as $toggle) {
        $settings[$toggle] = (bool) ($row[$toggle] ?? true);
    }
    $settings['image'] = $row['image'] ?? null;
    $cards = db()->query('SELECT id, title, summary, alt, icon, color, image, visible FROM expertise_cards ORDER BY sort_order, id')->fetchAll();
    foreach ($cards as &$card) {
        $card['visible'] = (bool) $card['visible'];
    }
    unset($card);
    return ['settings' => $settings, 'cards' => $cards];
}
