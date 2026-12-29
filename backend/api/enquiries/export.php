<?php
// The enquiries that match the current filters, as an Excel file.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/brand.php';
require_once dirname(__DIR__, 2) . '/includes/enquiries.php';
require_once dirname(__DIR__, 2) . '/includes/xlsx.php';

require_method('GET');
require_permission('enquiries');

$name = brand_settings()['website_name'];
$filter = enquiry_filters($_GET);
$stmt = db()->prepare("SELECT * FROM enquiries {$filter['clause']} ORDER BY created_at DESC, id DESC");
$stmt->execute($filter['params']);
$items = $stmt->fetchAll();

$day = fn($date) => date('d/m/Y', strtotime($date));
$dates = $filter['dates'];
$range = !$dates ? 'All dates' : (isset($dates['from']) ? $day($dates['from']) : 'Start') . ' to ' . (isset($dates['to']) ? $day($dates['to']) : 'today');
$rows = [
    [["$name - " . ($filter['archived'] ? 'Archived enquiries' : 'Enquiries'), 1]],
    [['Exported: ' . date('d/m/Y ' . TIME_FORMAT), 0]],
    [["Date range: $range", 0]],
    [['Status: ' . ($filter['status'] ? ucfirst($filter['status']) : 'All'), 0]],
    [['Total enquiries: ' . count($items), 0]],
    [],
    array_map(fn($title) => [$title, 2], ['Received', 'Full name', 'Company', 'Email', 'Phone', 'Service', 'Project location', 'Message', 'Status']),
];
foreach ($items as $i => $item) {
    $band = $i % 2 ? 4 : 3;
    $cells = [[date('d/m/Y ' . TIME_FORMAT, strtotime($item['created_at'])), $band]];
    foreach (['full_name', 'company_name', 'email', 'phone', 'service', 'project_location', 'message'] as $field) {
        $cells[] = [$item[$field], $band];
    }
    $cells[] = [ucfirst($item['status']), $item['status'] === 'unread' ? 5 : 6];
    $rows[] = $cells;
}

header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
header('Content-Disposition: attachment; filename="' . preg_replace('/[^A-Za-z0-9]+/', '-', $name) . '-enquiries-' . date('d-m-Y') . '.xlsx"');
echo xlsx_file('Enquiries', $rows, [22, 22, 24, 28, 18, 30, 20, 60, 10], 7);
