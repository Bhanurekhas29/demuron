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
    exit;
}
foreach (preg_split('/;\r?\n/', file_get_contents('/var/www/deploy.sql')) as $statement) {
    if (trim($statement) !== '') {
        $db->exec($statement);
    }
}
$db->exec('CREATE TABLE deploy_done (id TINYINT PRIMARY KEY)');
echo "Database created\n";
