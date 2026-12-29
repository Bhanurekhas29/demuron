<?php
// Locks the active Super Admins so two requests cannot remove the last one together.
function is_last_super_admin(int $userId): bool
{
    $ids = db()->query("SELECT id FROM admins WHERE role = 'Super Admin' AND status = 'active' FOR UPDATE")
        ->fetchAll(PDO::FETCH_COLUMN);
    return count($ids) === 1 && (int) $ids[0] === $userId;
}
