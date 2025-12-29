<?php

require __DIR__ . '/../../vendor/autoload.php';

// Carregar variáveis do .env usando DotEnv
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/../..');
$dotenv->load();

session_start();

use App\Core\Router;

$router = new Router();

// Define routes
$router->get('/', 'HomeController@index');
$router->get('/user', 'UserController@index');
$router->get('/user/show', 'UserController@show');

// Auth Routes
$router->get('/login', 'AuthController@login');
$router->post('/login', 'AuthController@authenticate');
$router->get('/logout', 'AuthController@logout');

// Dashboard Routes
$router->get('/dashboard', 'DashboardController@index');

// Dispatch
$router->dispatch($_SERVER['REQUEST_URI'], $_SERVER['REQUEST_METHOD']);
