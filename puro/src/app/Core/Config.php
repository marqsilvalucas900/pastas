<?php

namespace App\Core;

class Config
{
    public static function get($key, $default = null)
    {
        $config = require __DIR__ . '/../../config/app.php';
        return $config[$key] ?? $default;
    }
}
