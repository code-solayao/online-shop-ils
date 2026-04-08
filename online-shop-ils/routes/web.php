<?php

use App\Http\Controllers\AppController;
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
})->middleware(['auth', 'verified'])->name('laravel_dashboard');

Route::controller(AppController::class)->group(function () {
    Route::get('/', 'index')->name('home');
    Route::get('/store/cyclist-clothings', 'cyclist_clothings')->name('cyclist_clothings');
});

require __DIR__.'/settings.php';
