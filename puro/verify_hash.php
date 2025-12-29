<?php
$hash = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';
$password = '123456';

echo "Testing hash: $hash\n";
echo "Password: $password\n";
echo "Result: " . (password_verify($password, $hash) ? 'TRUE' : 'FALSE') . "\n";

echo "Generating new hash for '123456':\n";
echo password_hash('123456', PASSWORD_BCRYPT) . "\n";
