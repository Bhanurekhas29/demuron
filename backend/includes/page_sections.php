<?php
// Page sections made of texts, visibility switches, pictures and an optional list of cards.
// Each page key is also the permission key in config/pages.php.
// How many projects the home page shows
const HOME_PROJECTS = 3;

const PAGE_SECTIONS = [
    'contact-us' => [
        'hero' => ['fields' => ['label' => 40, 'title' => 40, 'highlight' => 40, 'title_end' => 40, 'description' => 400, 'alt' => 150, 'button_label' => 40, 'call_label' => 40], 'toggles' => ['show_section', 'show_button', 'show_call'], 'images' => ['image'], 'cards' => 0],
        // The cards are the choices in the "Service Interested In" list
        'form' => ['fields' => ['label' => 40, 'title' => 120, 'highlight' => 40, 'description' => 400, 'form_title' => 80, 'form_text' => 200,
            'name_label' => 40, 'name_hint' => 60, 'company_label' => 40, 'company_hint' => 60, 'email_label' => 40, 'email_hint' => 60, 'phone_label' => 40, 'phone_hint' => 60, 'service_label' => 40, 'service_hint' => 60, 'location_label' => 40, 'location_hint' => 60, 'message_label' => 40, 'message_hint' => 60, 'button_label' => 40, 'success_message' => 200, 'failure_message' => 200, 'privacy_note' => 200, 'hours_label' => 40, 'hours' => 200],
            'toggles' => ['show_section', 'show_phone', 'show_email', 'show_address'], 'images' => [], 'cards' => 12],
        'location' => ['fields' => ['label' => 40, 'title' => 120, 'highlight' => 40, 'description' => 400, 'map_query' => 200, 'map_title' => 150], 'toggles' => ['show_section', 'show_map'], 'images' => [], 'cards' => 0],
        'steps' => ['fields' => ['title' => 80, 'highlight' => 40], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 6],
        'faq' => ['fields' => ['title' => 80, 'highlight' => 40], 'toggles' => ['show_section', 'show_cards'], 'images' => ['image'], 'cards' => 12, 'card_title' => 160],
        'connect' => ['fields' => ['label' => 40, 'title' => 120, 'highlight' => 40, 'title_end' => 40, 'description' => 400, 'button_label' => 40, 'button_link' => 255, 'alt' => 150], 'toggles' => ['show_section', 'show_button'], 'images' => ['image'], 'cards' => 0],
    ],
    'projects' => [
        'hero' => ['fields' => ['label' => 40, 'title' => 120, 'highlight' => 40, 'description' => 400, 'alt' => 150, 'tab1' => 40, 'tab2' => 40, 'tab3' => 40, 'tab4' => 40], 'toggles' => ['show_section'], 'images' => ['image'], 'cards' => 0],
        'residential' => ['fields' => ['title' => 120, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 40],
        'facilities' => ['fields' => ['title' => 120, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 40],
        'civil' => ['fields' => ['title' => 120, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 40],
        'interior' => ['fields' => ['title' => 120, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 40],
        'faq' => ['fields' => ['label' => 40, 'title' => 120], 'toggles' => ['show_section', 'show_cards'], 'images' => ['image'], 'cards' => 12, 'card_title' => 160],
        'connect' => ['fields' => ['label' => 40, 'title' => 40, 'highlight' => 40, 'title_end' => 40, 'description' => 400, 'button_label' => 40, 'button_link' => 255, 'button2_label' => 40, 'button2_link' => 255], 'toggles' => ['show_section', 'show_button', 'show_button2'], 'images' => ['image'], 'cards' => 0],
    ],
    'services' => [
        'hero' => ['fields' => ['label' => 40, 'title' => 120, 'description' => 400, 'alt' => 150, 'button_label' => 40, 'button_link' => 255], 'toggles' => ['show_section', 'show_button'], 'images' => ['image'], 'cards' => 0],
        'core' => ['fields' => ['label' => 40, 'title' => 120, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 6],
        'capabilities' => ['fields' => ['label' => 40, 'title' => 120, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => ['image'], 'cards' => 8],
        'properties' => ['fields' => ['label' => 40, 'title' => 80, 'highlight' => 40, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 8],
        'process' => ['fields' => ['label' => 40, 'title' => 80, 'highlight' => 40], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 8],
        'featured' => ['fields' => ['label' => 40, 'title' => 80, 'highlight' => 40, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 6],
        'faq' => ['fields' => ['label' => 40, 'title' => 80, 'highlight' => 40, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => ['image'], 'cards' => 12, 'card_title' => 160],
        'promise' => ['fields' => ['title' => 120, 'description' => 400], 'toggles' => ['show_section'], 'images' => ['image'], 'cards' => 0],
        'connect' => ['fields' => ['title' => 120, 'description' => 400, 'button_label' => 40, 'button_link' => 255, 'button2_label' => 40, 'button2_link' => 255], 'toggles' => ['show_section', 'show_button', 'show_button2'], 'images' => ['image'], 'cards' => 0],
    ],
    'about-us' => [
        'hero' => ['fields' => ['label' => 40, 'title' => 120, 'highlight' => 80, 'description' => 400, 'alt' => 150], 'toggles' => ['show_section'], 'images' => ['image'], 'cards' => 0],
        'who' => ['fields' => ['label' => 40, 'title' => 120, 'body' => 3000, 'closing' => 600, 'alt' => 150, 'alt2' => 150], 'toggles' => ['show_section', 'show_images', 'show_closing'], 'images' => ['image', 'image2'], 'cards' => 0],
        'purpose' => ['fields' => ['heading' => 80, 'vision_title' => 40, 'vision_text' => 900, 'mission_title' => 40, 'mission_text' => 900], 'toggles' => ['show_section', 'show_vision', 'show_mission'], 'images' => [], 'cards' => 0],
        'values' => ['fields' => ['label' => 40, 'title' => 120, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 8],
        'process' => ['fields' => ['label' => 40, 'title' => 120, 'description' => 400], 'toggles' => ['show_section', 'show_cards'], 'images' => [], 'cards' => 8],
        'commitment' => ['fields' => ['label' => 40, 'title' => 120], 'toggles' => ['show_section', 'show_cards'], 'images' => ['image'], 'cards' => 8],
        'faq' => ['fields' => ['label' => 40, 'title' => 120], 'toggles' => ['show_section', 'show_cards'], 'images' => ['image'], 'cards' => 12, 'card_title' => 160],
        'connect' => ['fields' => ['title' => 120, 'description' => 400, 'button_label' => 40, 'button_link' => 255, 'button2_label' => 40, 'button2_link' => 255], 'toggles' => ['show_section', 'show_button', 'show_button2'], 'images' => ['image'], 'cards' => 0],
    ],
];

function page_section(string $page, string $name): array
{
    if (!isset(PAGE_SECTIONS[$page][$name])) {
        fail('Unknown section', 404);
    }
    return PAGE_SECTIONS[$page][$name];
}

function page_section_data(string $page, string $name): array
{
    $config = page_section($page, $name);
    $query = db()->prepare('SELECT data FROM page_sections WHERE page = ? AND name = ?');
    $query->execute([$page, $name]);
    $stored = json_decode((string) $query->fetchColumn(), true) ?: [];

    $settings = [];
    foreach ($config['fields'] as $field => $max) {
        $settings[$field] = $stored[$field] ?? '';
    }
    foreach ($config['toggles'] as $toggle) {
        $settings[$toggle] = (bool) ($stored[$toggle] ?? true);
    }
    foreach ($config['images'] as $image) {
        $settings[$image] = $stored[$image] ?? null;
    }

    $cards = [];
    if ($config['cards']) {
        $query = db()->prepare('SELECT id, title, summary, alt, icon, color, image, anchor, featured, visible, intro, button_label, button_link FROM page_cards WHERE page = ? AND section = ? ORDER BY sort_order, id');
        $query->execute([$page, $name]);
        $cards = $query->fetchAll();
        foreach ($cards as &$card) {
            $card['visible'] = (bool) $card['visible'];
            $card['featured'] = (bool) $card['featured'];
        }
        unset($card);
    }
    return ['settings' => $settings, 'cards' => $cards];
}
