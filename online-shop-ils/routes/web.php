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
})->middleware(['auth', 'verified'])->name('laravelDashboard');

Route::controller(AppController::class)->group(function () {
    Route::get('/', 'index')->name('home');
    Route::get('/store/cyclist-clothings', 'cyclistClothings')->name('cyclist-clothings');
});

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

require __DIR__.'/settings.php';
