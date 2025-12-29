<?php
require __DIR__ . '/../../vendor/autoload.php';

use App\Auth\JWTHandler;

try {
    $jwt = new JWTHandler();
    echo "JWTHandler instantiated successfully.\n";
    $token = $jwt->encode(['test' => 'data']);
    echo "Token generated: " . substr($token, 0, 10) . "...\n";
} catch (Throwable $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
