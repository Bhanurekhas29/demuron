<?php
// The "Demuron Advantage" section of the home page.
const ADVANTAGE_FIELDS = ['label' => 40, 'title' => 60, 'highlight' => 60, 'description' => 400, 'button_label' => 40, 'button_link' => 255];
const ADVANTAGE_TOGGLES = ['show_section', 'show_cards', 'show_button'];
const ADVANTAGE_ICONS = ['team', 'shield', 'handshake', 'puzzle', 'wrench', 'building', 'worker', 'gear'];
const ADVANTAGE_COLORS = ['navy', 'sky', 'orange'];

function advantage_data(): array
{
    $row = db()->query('SELECT * FROM advantage_settings WHERE id = 1')->fetch() ?: [];
    $settings = [];
    foreach (ADVANTAGE_FIELDS as $field => $max) {
        $settings[$field] = $row[$field] ?? '';
    }
    foreach (ADVANTAGE_TOGGLES as $toggle) {
        $settings[$toggle] = (bool) ($row[$toggle] ?? true);
    }
    $settings['image'] = $row['image'] ?? null;
    $cards = db()->query('SELECT id, title, summary, icon, color, visible FROM advantage_cards ORDER BY sort_order, id')->fetchAll();
    foreach ($cards as &$card) {
        $card['visible'] = (bool) $card['visible'];
    }
    unset($card);
    return ['settings' => $settings, 'cards' => $cards];
}
