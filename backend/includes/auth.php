<?php
function start_admin_session(): void
{
    session_name('demuron_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    ini_set('session.use_strict_mode', '1');
    session_start();
}

function permissions_for(int $userId): array
{
    $stmt = db()->prepare("SELECT page_key, can_view, can_add, can_edit, can_delete FROM user_permissions WHERE user_id = ?");
    $stmt->execute([$userId]);
    $permissions = [];
    foreach ($stmt->fetchAll() as $row) {
        $permissions[$row["page_key"]] = [
            "view" => (bool) $row["can_view"], "add" => (bool) $row["can_add"],
            "edit" => (bool) $row["can_edit"], "delete" => (bool) $row["can_delete"],
        ];
    }
    return $permissions;
}

function current_admin(): ?array
{
    if (empty($_SESSION["admin_id"])) {
        return null;
    }
    $stmt = db()->prepare("SELECT id, username, email, full_name, role, time_format FROM admins WHERE id = ? AND status = 'active'");
    $stmt->execute([$_SESSION["admin_id"]]);
    $admin = $stmt->fetch();
    if (!$admin) {
        return null;
    }
    $admin["permissions"] = permissions_for((int) $admin["id"]);
    return $admin;
}

function require_admin(): array
{
    $admin = current_admin();
    if (!$admin) {
        fail("Please log in", 401);
    }
    return $admin;
}

function require_super_admin(): array
{
    $admin = require_admin();
    if ($admin["role"] !== "Super Admin") {
        fail("You do not have access to this", 403);
    }
    return $admin;
}

function can(array $admin, string $page, string $action = "view"): bool
{
    return $admin["role"] === "Super Admin" || !empty($admin["permissions"][$page][$action]);
}

// $action is view, add, edit or delete.
function require_permission(string $page, string $action = "view"): array
{
    $admin = require_admin();
    if (!can($admin, $page, $action)) {
        fail("You do not have access to this", 403);
    }
    return $admin;
}
