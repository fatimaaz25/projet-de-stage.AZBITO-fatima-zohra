<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Voyage;
use Illuminate\Http\Request;

class AdminVoyageController extends Controller
{
    // كل الvoyages
    public function index()
    {
        return response()->json(Voyage::all());
    }

    // خلق voyage جديد
    public function store(Request $request)
    {
        $request->validate([
            'titre'              => 'required|string',
            'description'        => 'required|string',
            'destination'        => 'required|string',
            'prix'               => 'required|numeric',
            'date_depart'        => 'required|date',
            'date_retour'        => 'required|date',
            'places_disponibles' => 'required|integer',
        ]);

        $voyage = Voyage::create($request->all());

        return response()->json([
            'message' => 'Voyage créé avec succès',
            'voyage'  => $voyage
        ], 201);
    }

    // تعديل voyage
    public function update(Request $request, $id)
    {
        $voyage = Voyage::findOrFail($id);
        $voyage->update($request->all());

        return response()->json([
            'message' => 'Voyage modifié avec succès',
            'voyage'  => $voyage
        ]);
    }

    // حذف voyage
    public function destroy($id)
    {
        Voyage::findOrFail($id)->delete();

        return response()->json([
            'message' => 'Voyage supprimé avec succès'
        ]);
    }
}