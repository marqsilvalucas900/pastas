<?php

namespace App\Controllers;

use App\Models\User;

class AuthController extends Controller
{
    // protected function view($view, $data = [])
    // {
    //     //imprime somente o conteúdo sem o layout
    //     extract($data);
    //     require __DIR__ . "/../Views/{$view}.php";
    // }

    public function login()
    {
        $token = $_COOKIE['auth_token'] ?? null;
        $jwtHandler = new \App\Auth\JWTHandler();
        $payload = null;

        if ($token) {
            $payload = $jwtHandler->decode($token);
        }

        if ($payload) {
            header('Location: /dashboard');
            exit;
        } else {
            $this->view('auth/login', ['title' => 'Login']);
        }
    }

    public function authenticate()
    {
        $email = $_POST['email'] ?? '';
        $password = $_POST['password'] ?? '';

        $userModel = new User();
        $user = $userModel->findByEmail($email);
        // Log the user data
        error_log("User data: " . json_encode($user) . PHP_EOL, 3, __DIR__ . '/../../log.txt');

        // Log password verification result
        $verify = password_verify($password, $user['password']);
        error_log("Password verification: " . ($verify ? 'true' : 'false') . PHP_EOL, 3, __DIR__ . '/../../log.txt');

        if ($user && $verify) {
            // Gerar Token JWT
            $jwtHandler = new \App\Auth\JWTHandler();
            $token = $jwtHandler->encode([
                'user_id' => $user['id'],
                'user_name' => $user['name']
            ]);

            // Definir Cookie (HttpOnly)
            // Nota: Em produção, defina 'secure' => true se estiver usando HTTPS
            setcookie('auth_token', $token, [
                'expires' => time() + 3600,
                'path' => '/',
                'httponly' => true,
                'samesite' => 'Strict'
            ]);

            header('Location: /dashboard');
            exit;
        } else {
            $this->view('auth/login', ['title' => 'Login', 'error' => 'Invalid credentials']);
        }
    }

    public function logout()
    {
        // Remove o cookie definindo uma data de expiração no passado
        setcookie('auth_token', '', time() - 3600, '/');
        header('Location: /login');
        exit;
    }
}
