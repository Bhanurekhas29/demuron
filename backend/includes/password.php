<?php
// Use this wherever a password is set.
function password_rule_errors(string $password): array
{
    $errors = [];
    if (strlen($password) < 8 || strlen($password) > 72) {
        $errors[] = '8 to 72 characters';
    }
    if (!preg_match('/[A-Z]/', $password)) {
        $errors[] = 'At least one capital letter';
    }
    if (!preg_match('/[0-9]/', $password)) {
        $errors[] = 'At least one number';
    }
    if (!preg_match('/[^A-Za-z0-9]/', $password)) {
        $errors[] = 'At least one special character';
    }
    return $errors;
}
