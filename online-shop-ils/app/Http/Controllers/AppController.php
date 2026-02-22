<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AppController extends Controller
{
    public function index() 
    {
        return inertia('index');
    }

    public function cyclistClothings() 
    {
        return inertia('store/cyclist-clothings');
    }

    public function about() {
        return Inertia::render('About');
    }
}
