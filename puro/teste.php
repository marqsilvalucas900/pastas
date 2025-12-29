<?php

$config = require __DIR__ . '/src/config/database.php';
$dsn = "mysql:host={$config['host']};dbname={$config['name']};charset=utf8";

try {
    $pdo = new PDO($dsn, $config['user'], $config['pass']);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "Connected successfully";
} catch (PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}