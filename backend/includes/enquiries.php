<?php
// The filters shared by the Enquiries list and the Excel export.
function enquiry_filters(array $query): array
{
    $params = [];
    // The inbox and the Archived tab never mix
    $archived = ($query['archived'] ?? '') === '1';
    $where = [$archived ? 'archived_at IS NOT NULL' : 'archived_at IS NULL'];
    $q = is_string($query['q'] ?? null) ? mb_substr(trim($query['q']), 0, 100) : '';
    if ($q !== '') {
        $like = '%' . addcslashes($q, '\\%_') . '%';
        $where[] = '(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR company_name LIKE ? OR service LIKE ?)';
        array_push($params, $like, $like, $like, $like, $like);
    }
    $status = in_array($query['status'] ?? '', ['unread', 'read'], true) ? $query['status'] : '';
    if ($status !== '') {
        $where[] = 'status = ?';
        $params[] = $status;
    }
    $dates = [];
    foreach (['from' => ['>=', '00:00:00'], 'to' => ['<=', '23:59:59']] as $key => [$sign, $time]) {
        $date = is_string($query[$key] ?? null) ? $query[$key] : '';
        if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
            $where[] = "created_at $sign ?";
            $params[] = "$date $time";
            $dates[$key] = $date;
        }
    }
    return ['archived' => $archived, 'clause' => 'WHERE ' . implode(' AND ', $where), 'params' => $params, 'status' => $status, 'dates' => $dates];
}
