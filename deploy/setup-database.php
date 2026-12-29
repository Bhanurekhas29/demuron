<?php
// Runs when the container starts. Creates and fills the database the first time only.
require '/var/www/html/config/config.php';
require '/var/www/html/config/database.php';

$name = env('DB_NAME');
if (!preg_match('/^\w+$/', $name)) {
    exit("DB_NAME is missing or not a plain name\n");
}
db_connect('')->exec("CREATE DATABASE IF NOT EXISTS `$name` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");

$db = db_connect($name);
if ($db->query("SHOW TABLES LIKE 'deploy_done'")->fetch()) {
    echo "Database already set up\n";
} else {
    foreach (preg_split('/;\r?\n/', file_get_contents('/var/www/deploy.sql')) as $statement) {
        if (trim($statement) !== '') {
            $db->exec($statement);
        }
    }
    $db->exec('CREATE TABLE deploy_done (id TINYINT PRIMARY KEY)');
    echo "Database created\n";
}

// Once each: the SEO content, page by page
foreach (['7a', '7b', '7c', '7d', '7e'] as $part) {
    if ($db->query("SHOW TABLES LIKE 'deploy_$part'")->fetch()) continue;
    // Table changes come first. The wording is saved all together or not at all, so a failed
    // start can simply be run again.
    foreach (preg_split('/;\r?\n/', file_get_contents("/var/www/update_part$part.sql")) as $statement) {
        $statement = trim(preg_replace('/^--.*$/m', '', $statement));
        if ($statement === '') continue;
        if (preg_match('/^(ALTER|CREATE)\b/', $statement)) {
            try {
                $db->exec($statement);
            } catch (PDOException $e) {
                if (($e->errorInfo[1] ?? 0) !== 1060) throw $e; // 1060: the column is already there
            }
        } else {
            if (!$db->inTransaction()) $db->beginTransaction();
            $db->exec($statement);
        }
    }
    if ($db->inTransaction()) $db->commit();
    $db->exec("CREATE TABLE deploy_$part (id TINYINT PRIMARY KEY)");
    echo "Content update $part applied\n";
}

// Once only: the Demuron logos for Brand & Credits. The files are part of the site (media/brand), so they
// survive restarts. A logo already chosen in the admin panel is left alone, as is one removed later.
if (!$db->query("SHOW TABLES LIKE 'deploy_logos'")->fetch()) {
    $db->exec("UPDATE brand_settings SET
        header_logo = COALESCE(header_logo, 'media/brand/a4c546805995b24d40b93d5d.png'),
        footer_logo = COALESCE(footer_logo, 'media/brand/c72e0087a496153e732af81b.png'),
        favicon = COALESCE(favicon, 'media/brand/5d1bc446be7d9253f7e1e7e0.png')
        WHERE id = 1");
    $db->exec('CREATE TABLE deploy_logos (id TINYINT PRIMARY KEY)');
    echo "Logos set\n";
}
