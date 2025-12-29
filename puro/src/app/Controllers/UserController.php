<?php

namespace App\Controllers;

use App\Models\User;

class UserController extends Controller
{
    public function index()
    {
        $userModel = new User();
        $users = $userModel->all();
        $this->view('user/index', ['users' => $users, 'title' => 'User List']);
    }

    public function show()
    {
        $id = $_GET['id'] ?? 1; // Simplistic ID retrieval
        $userModel = new User();
        $user = $userModel->find($id);
        $this->view('user/show', ['user' => $user, 'title' => 'User Profile']);
    }
}
