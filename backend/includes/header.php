<?php
function header_data(): array
{
    $menu = db()->query('SELECT page_key, label, visible FROM header_menu ORDER BY sort_order')->fetchAll();
    foreach ($menu as &$item) {
        $item['visible'] = (bool) $item['visible'];
    }
    unset($item);
    $row = db()->query('SELECT cta_label, cta_link, cta_visible FROM header_settings WHERE id = 1')->fetch() ?: [];
    return [
        'menu' => $menu,
        'cta' => [
            'label' => $row['cta_label'] ?? '',
            'link' => $row['cta_link'] ?? '',
            'visible' => (bool) ($row['cta_visible'] ?? false),
        ],
    ];
}
