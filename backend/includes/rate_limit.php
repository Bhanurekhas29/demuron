<?php
// Failed logins: 5 per account or 20 per IP address within 15 minutes.
function login_is_blocked(string $ip, string $identifier): bool
{
    $stmt = db()->prepare(
        'SELECT COUNT(*) AS total, COALESCE(SUM(identifier = ?), 0) AS account
           FROM login_attempts
          WHERE ip_address = ? AND attempted_at > NOW() - INTERVAL 15 MINUTE'
    );
    $stmt->execute([$identifier, $ip]);
    $row = $stmt->fetch();
    return $row['account'] >= 5 || $row['total'] >= 20;
}

function record_failed_login(string $ip, string $identifier): void
{
    db()->exec('DELETE FROM login_attempts WHERE attempted_at < NOW() - INTERVAL 1 DAY');
    db()->prepare('INSERT INTO login_attempts (ip_address, identifier) VALUES (?, ?)')
        ->execute([$ip, $identifier]);
}

function clear_failed_logins(string $ip, string $identifier): void
{
    db()->prepare('DELETE FROM login_attempts WHERE ip_address = ? AND identifier = ?')
        ->execute([$ip, $identifier]);
}
