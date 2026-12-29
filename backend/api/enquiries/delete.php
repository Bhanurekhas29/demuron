<?php
// Permanent deletion: Super Admin only, and only for an enquiry that is already archived.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST');
require_super_admin();
$input = json_input();
$stmt = db()->prepare('DELETE FROM enquiries WHERE id = ? AND archived_at IS NOT NULL');
$stmt->execute([(int) ($input['id'] ?? 0)]);
if (!$stmt->rowCount()) {
    fail('Only an archived enquiry can be deleted.', 404);
}
json_response(['success' => true, 'message' => 'Enquiry deleted']);
