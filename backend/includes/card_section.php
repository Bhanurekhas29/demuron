<?php
// Home page sections made of a heading and an ordered list of cards.
// Table and column names come only from this list, never from the request.
const CARD_SECTIONS = [
    'cta' => [
        'settings' => 'cta_settings', 'rows' => 'cta_stats', 'max' => 4,
        'fields' => ['label' => 40, 'title' => 60, 'highlight' => 60, 'description' => 400, 'button_label' => 40, 'button_link' => 255, 'button2_label' => 40, 'button2_link' => 255, 'alt' => 150],
        'toggles' => ['show_section', 'show_cards', 'show_button', 'show_button2'],
        'row_fields' => ['title' => 80, 'value' => 12, 'icon' => 20, 'color' => 10],
        'background' => true,
    ],
    'work' => [
        'settings' => 'work_settings', 'rows' => 'work_cards', 'max' => 9,
        'fields' => ['label' => 40, 'title' => 60, 'highlight' => 60, 'description' => 400, 'button_label' => 40, 'button_link' => 255],
        'toggles' => ['show_section', 'show_cards', 'show_button'],
        'row_fields' => ['title' => 80, 'category' => 80],
        'background' => true,
        'from_projects' => true,
    ],
    'clients' => [
        'settings' => 'client_settings', 'rows' => 'client_logos', 'max' => 30,
        'fields' => ['title' => 60, 'highlight' => 60, 'description' => 400],
        'toggles' => ['show_section', 'show_cards'],
        'row_fields' => ['title' => 80],
        'background' => false,
    ],
    'property' => [
        'settings' => 'property_settings', 'rows' => 'property_cards', 'max' => 10,
        'fields' => ['title' => 60, 'highlight' => 60, 'description' => 400, 'button_label' => 40, 'button_link' => 255],
        'toggles' => ['show_section', 'show_cards', 'show_button'],
        'row_fields' => ['title' => 80, 'summary' => 160, 'icon' => 20],
        'background' => false,
    ],
    'capability' => [
        'settings' => 'capability_settings', 'rows' => 'capability_cards', 'max' => 12,
        'fields' => ['title' => 60, 'highlight' => 60, 'description' => 400, 'button_label' => 40, 'button_link' => 255],
        'toggles' => ['show_section', 'show_cards', 'show_button'],
        'row_fields' => ['title' => 80, 'summary' => 160, 'icon' => 20],
        'background' => false,
    ],
    'faq' => [
        'settings' => 'faq_settings', 'rows' => 'faq_items', 'max' => 20,
        'fields' => ['title' => 60, 'highlight' => 60],
        'toggles' => ['show_section', 'show_cards'],
        'row_fields' => ['title' => 160, 'summary' => 600],
        'background' => true,
    ],
];

function card_section(string $name): array
{
    if (!isset(CARD_SECTIONS[$name])) {
        fail('Unknown section', 404);
    }
    return CARD_SECTIONS[$name];
}

function card_section_data(string $name): array
{
    $config = card_section($name);
    $row = db()->query("SELECT * FROM {$config['settings']} WHERE id = 1")->fetch() ?: [];
    $settings = [];
    foreach ($config['fields'] as $field => $max) {
        $settings[$field] = $row[$field] ?? '';
    }
    foreach ($config['toggles'] as $toggle) {
        $settings[$toggle] = (bool) ($row[$toggle] ?? true);
    }
    if ($config['background']) {
        $settings['image'] = $row['image'] ?? null;
    }
    if (!empty($config['from_projects'])) {
        // Selected Work shows the projects ticked "Show on Home page"
        $cards = db()->query("SELECT id, title, alt, SUBSTRING_INDEX(summary, '\n', 1) AS category, image, visible FROM page_cards
            WHERE page = 'projects' AND featured = 1 ORDER BY FIELD(section, 'residential', 'facilities', 'civil', 'interior'), sort_order")->fetchAll();
    } else {
        $columns = implode(', ', array_keys($config['row_fields']));
        $cards = db()->query("SELECT id, $columns, image, visible FROM {$config['rows']} ORDER BY sort_order, id")->fetchAll();
    }
    foreach ($cards as &$card) {
        $card['visible'] = (bool) $card['visible'];
    }
    unset($card);
    return ['settings' => $settings, 'cards' => $cards];
}
