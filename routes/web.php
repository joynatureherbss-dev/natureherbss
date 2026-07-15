<?php

use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/product/{slug}', [PageController::class, 'product'])->name('product');
Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/resources', [PageController::class, 'resources'])->name('resources');
Route::get('/resources/{slug}', [PageController::class, 'resource'])->name('resource.show');
Route::get('/faq', [PageController::class, 'faq'])->name('faq');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');
Route::get('/robots.txt', [PageController::class, 'robots'])->name('robots');
Route::get('/sitemap.xml', [PageController::class, 'sitemap'])->name('sitemap');
