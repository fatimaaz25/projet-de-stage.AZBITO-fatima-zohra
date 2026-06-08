<?php

use Illuminate\Support\Facades\Route;

Route::get('/test-session', function () {
    session(['test' => 'hello' ]);
    return session('test');
});