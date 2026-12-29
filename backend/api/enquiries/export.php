<?php
// The enquiries that match the current filters, as an Excel file.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/brand.php';
require_once dirname(__DIR__, 2) . '/includes/enquiries.php';
require_once dirname(__DIR__, 2) . '/includes/xlsx.php';

require_method('GET');
require_permission('enquiries');

$brand = brand_settings();
$name = $brand['website_name'];
$filter = enquiry_filters($_GET);
$stmt = db()->prepare("SELECT * FROM enquiries {$filter['clause']} ORDER BY created_at DESC, id DESC");
$stmt->execute($filter['params']);
$items = $stmt->fetchAll();

$day = fn($date) => date('d/m/Y', strtotime($date));
$dates = $filter['dates'];
$range = !$dates ? 'All dates' : (isset($dates['from']) ? $day($dates['from']) : 'Start') . ' to ' . (isset($dates['to']) ? $day($dates['to']) : 'today');
$unread = count(array_filter($items, fn($item) => $item['status'] === 'unread'));
$headings = ['No.', 'Received', 'Full name', 'Company', 'Email', 'Phone', 'Service', 'Project location', 'Message', 'Status'];
// A coloured band runs across every column, so each of its cells carries the style
$band = fn($text, $style, $from = 1) => array_map(fn($i) => [$i === $from ? $text : '', $style], array_keys($headings));
$rows = [
    $band("$name - " . ($filter['archived'] ? 'Archived enquiries' : 'Enquiries report'), 1),
    $band('Exported ' . date('d/m/Y ' . TIME_FORMAT) . "  |  All times are Dubai time  |  Date range: $range  |  Status: " . ($filter['status'] ? ucfirst($filter['status']) : 'All'), 8),
    $band('Total: ' . count($items) . '        Unread: ' . $unread . '        Read: ' . (count($items) - $unread), 9, 0),
    [],
    array_map(fn($title) => [$title, 2], $headings),
];
foreach ($items as $i => $item) {
    $style = $i % 2 ? 4 : 3;
    $cells = [[$i + 1, $style], [date('d/m/Y ' . TIME_FORMAT, strtotime($item['created_at'])), $style]];
    foreach (['full_name', 'company_name', 'email', 'phone', 'service', 'project_location', 'message'] as $field) {
        $cells[] = [$item[$field], $style];
    }
    $cells[] = [ucfirst($item['status']), $item['status'] === 'unread' ? 5 : ($i % 2 ? 7 : 6)];
    $rows[] = $cells;
}

header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
header('Content-Disposition: attachment; filename="' . preg_replace('/[^A-Za-z0-9]+/', '-', $name) . '-enquiries-' . date('d-m-Y') . '.xlsx"');
echo xlsx_file('Enquiries', $rows, [10, 21, 22, 24, 28, 18, 30, 20, 60, 10], 5, [
    'merge' => ['B1:J1', 'B2:J2', 'A3:J3'],
    'heights' => [1 => 30, 2 => 20, 3 => 24, 4 => 8, 5 => 22],
    'logo' => brand_logo_path($brand['header_logo']),
]);
