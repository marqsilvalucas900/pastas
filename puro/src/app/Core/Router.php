<?php

namespace App\Core;

class Router
{
    protected $routes = [];

    public function get($uri, $controller)
    {
        $this->routes['GET'][$uri] = $controller;
    }

    public function post($uri, $controller)
    {
        $this->routes['POST'][$uri] = $controller;
    }

    public function dispatch($uri, $method)
    {
        // Simple URI cleanup to remove query strings and trailing slashes if needed
        $uri = parse_url($uri, PHP_URL_PATH);
        // Remover a pasta do projeto da URI se estiver sendo executada em um subdiretório (por exemplo, localhost/meu-projeto-mvc/public)
        // Ajustar esta lógica com base na implantação real. Por enquanto, vamos assumir uma correspondência básica.
        // Se servido diretamente de public via `php -S`, a URI começa com /.

        // Vamos assumir que o .htaccess envia tudo para index.php, então $uri é o que queremos.
        // Se estivermos em um subdiretório como /meu-projeto-mvc/public/home, talvez precisemos remover o prefixo.
        // Para simplificar, vamos procurar correspondências exatas ou definir um caminho base.

        $scriptName = dirname($_SERVER['SCRIPT_NAME']);
        if ($scriptName !== '/' && strpos($uri, $scriptName) === 0) {
            $uri = substr($uri, strlen($scriptName));
        }
        if ($uri === '') {
            $uri = '/';
        }

        if (array_key_exists($method, $this->routes) && array_key_exists($uri, $this->routes[$method])) {
            $controllerAction = $this->routes[$method][$uri];
            [$controller, $action] = explode('@', $controllerAction);

            $controller = "App\\Controllers\\{$controller}";
            $controllerInstance = new $controller();
            $controllerInstance->$action();
        } else {
            http_response_code(404);
            echo "404 Not Found";
        }
    }
}
