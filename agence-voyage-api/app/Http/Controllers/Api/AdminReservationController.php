<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use Illuminate\Http\Request;

class AdminReservationController extends Controller
{
    // كل الreservations
    public function index()
    {
        $reservations = Reservation::with(['user', 'voyage'])->get();
        return response()->json($reservations);
    }

    // تبديل statut ديال reservation
    public function update(Request $request, $id)
    {
        $request->validate([
            'statut' => 'required|in:en_attente,confirmee,annulee',
        ]);

        $reservation = Reservation::findOrFail($id);
        $reservation->update(['statut' => $request->statut]);

        return response()->json([
            'message'     => 'Statut modifié avec succès',
            'reservation' => $reservation
        ]);
    }
}