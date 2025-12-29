<?php
//escreve no log as variaveis
error_log("DB_HOST: " . $_ENV['DB_HOST'] . PHP_EOL, 3, __DIR__ . '/../../log.txt');
error_log("DB_NAME: " . $_ENV['DB_NAME'] . PHP_EOL, 3, __DIR__ . '/../../log.txt');
error_log("DB_USER: " . $_ENV['DB_USER'] . PHP_EOL, 3, __DIR__ . '/../../log.txt');
error_log("DB_PASS: " . $_ENV['DB_PASS'] . PHP_EOL, 3, __DIR__ . '/../../log.txt');


return [
    'host' => $_ENV['DB_HOST'],
    'name' => $_ENV['DB_NAME'],
    'user' => $_ENV['DB_USER'],
    'pass' => $_ENV['DB_PASS']
];
