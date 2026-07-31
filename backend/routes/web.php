<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ProductController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('/products', [ProductController::class,'index'])->name('products.index'); // Products route

    Route::get('/products/create', [ProductController::class,'create'])->name('products.create');

});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
