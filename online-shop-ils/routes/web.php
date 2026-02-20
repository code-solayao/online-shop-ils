<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/laravel', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('laravel');

Route::get('/laravel-dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('laravelDashboard');

require __DIR__.'/settings.php';
