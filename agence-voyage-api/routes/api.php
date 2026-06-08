<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\VoyageController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\AdminVoyageController;
use App\Http\Controllers\Api\AdminReservationController;
use App\Http\Controllers\Api\AdminContactController;


// Auth client — public
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// Routes publiques — Voyages
Route::get('/voyages',      [VoyageController::class, 'index']);
Route::get('/voyages/{id}', [VoyageController::class, 'show']);

// Contact — public
Route::post('/contact', [ContactController::class, 'store']);

// Routes protégées — client connecté
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);

    // Reservations
    Route::get('/reservations',  [ReservationController::class, 'index']);
    Route::post('/reservations', [ReservationController::class, 'store']);
});


// Routes admin uniquement
Route::middleware(['auth:sanctum', 'is_admin'])->prefix('admin')->group(function () {
    // Voyages CRUD
    Route::get('/voyages',         [AdminVoyageController::class, 'index']);
    Route::post('/voyages',        [AdminVoyageController::class, 'store']);
    Route::put('/voyages/{id}',    [AdminVoyageController::class, 'update']);
    Route::delete('/voyages/{id}', [AdminVoyageController::class, 'destroy']);

    // Reservations
    Route::get('/reservations',      [AdminReservationController::class, 'index']);
    Route::put('/reservations/{id}', [AdminReservationController::class, 'update']);

    // Contacts
    Route::get('/contacts',         [AdminContactController::class, 'index']);
    Route::delete('/contacts/{id}', [AdminContactController::class, 'destroy']);
});