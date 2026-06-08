<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Voyage extends Model
{
    use HasFactory;

    protected $fillable = [
        'titre',
        'description',
        'destination',
        'prix',
        'date_depart',
        'date_retour',
        'places_disponibles',
        'image',
    ];

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }
}