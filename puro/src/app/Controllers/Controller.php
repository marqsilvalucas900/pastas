<?php

namespace App\Controllers;

class Controller
{
    protected function view($view, $data = [])
    {
        extract($data);

        $viewFile = __DIR__ . "/../Views/{$view}.php";

        if (file_exists($viewFile)) {
            // Start output buffering
            ob_start();
            require $viewFile;
            // Get content
            $content = ob_get_clean();

            // Assume we use a main layout. If not, just echo content.
            // For this simple MVC, let's include the layout and pass content
            $layoutFile = __DIR__ . "/../Views/layouts/main.php";
            if (file_exists($layoutFile)) {
                require $layoutFile;
            } else {
                echo $content;
            }
        } else {
            die("View {$view} not found");
        }
    }
}
