<?php
// Moves an enquiry to the Archived tab, or back to the inbox.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST');
require_permission('enquiries', 'edit');
$input = json_input();
$archive = !empty($input['archived']);
$stmt = db()->prepare('UPDATE enquiries SET archived_at = ' . ($archive ? 'NOW()' : 'NULL') . ' WHERE id = ?');
$stmt->execute([(int) ($input['id'] ?? 0)]);
json_response(['success' => true, 'message' => $archive ? 'Enquiry archived' : 'Enquiry moved back to the inbox']);
