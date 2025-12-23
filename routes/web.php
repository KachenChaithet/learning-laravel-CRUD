<?php

use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/hi', function () {
    return "<a href='" . route('admin') . "'><h1>hello world</h1></a>";
});


Route::get('/blog/{name}', function ($name) {
    return "<h1>hello world $name</h1>";
});

Route::get('/admin/kar', function () {
    return "<h1>Welcome admin</h1>";
})->name('admin');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::get('products', [ProductController::class, 'index'])->name('product');

    Route::post('products', [ProductController::class, 'store'])->name('productStore');
    Route::get('products/create', [ProductController::class, 'create'])->name('productCreate');
    Route::get('products/{product}/edit', [ProductController::class, 'edit'])->name('productEdit');
    Route::put('products/{product}', [ProductController::class, 'update'])->name('productUpdate');
    Route::delete('products/{product}', [ProductController::class, 'destroy'])->name('productDestroy');
});



Route::fallback(function () {
    return "not found this page";
});

require __DIR__ . '/settings.php';
