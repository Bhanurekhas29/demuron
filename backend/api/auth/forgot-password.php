<?php
// Stub: email sending is added in a later part. The reply is the same for every address.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';

require_method('POST');
$email = trim((string) (json_input()['email'] ?? ''));

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail('Enter a valid email address', 422);
}

json_response([
    'success' => true,
    'message' => 'Password reset by email is not available yet. Please contact your administrator.',
]);
