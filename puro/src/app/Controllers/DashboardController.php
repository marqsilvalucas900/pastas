<?php

namespace App\Controllers;

class DashboardController extends Controller
{
    public function index()
    {
        $token = $_COOKIE['auth_token'] ?? null;
        $jwtHandler = new \App\Auth\JWTHandler();
        $payload = null;

        if ($token) {
            $payload = $jwtHandler->decode($token);
        }

        if (!$payload) {
            header('Location: /login');
            exit;
        }

        $this->view('dashboard/index', [
            'title' => 'Dashboard',
            'user_name' => $payload['user_name']
        ]);
    }
}
