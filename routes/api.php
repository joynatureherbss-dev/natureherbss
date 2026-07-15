<?php

use App\Http\Controllers\Api\LeadController;
use App\Http\Controllers\Api\TrackController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => response()->json(['message' => 'Joy Nature Herbss API']));
Route::post('/leads', [LeadController::class, 'store']);
Route::post('/track', [TrackController::class, 'store']);
