<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Voyage;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    // كيجيب reservations ديال client connecté
    public function index(Request $request)
    {
        $reservations = Reservation::with('voyage')
            ->where('user_id', $request->user()->id)
            ->get();

        return response()->json($reservations);
    }

    // nouvelle reservation 
    public function store(Request $request)
    {
        $request->validate([
            'voyage_id'        => 'required|exists:voyages,id',
            'nombre_personnes' => 'required|integer|min:1',
        ]);

        $voyage = Voyage::findOrFail($request->voyage_id);

        // places disponibles
        if ($voyage->places_disponibles < $request->nombre_personnes) {
            return response()->json([
                'message' => 'Places insuffisantes'
            ], 400);
        }

        // reservation
        $reservation = Reservation::create([
            'user_id'          => $request->user()->id,
            'voyage_id'        => $request->voyage_id,
            'nombre_personnes' => $request->nombre_personnes,
            'prix_total'       => $voyage->prix * $request->nombre_personnes,
            'statut'           => 'en_attente',
        ]);

        // places disponibles
        $voyage->places_disponibles -= $request->nombre_personnes;
        $voyage->save();

        return response()->json([
            'message'     => 'Réservation effectuée avec succès',
            'reservation' => $reservation
        ], 201);
    }
}