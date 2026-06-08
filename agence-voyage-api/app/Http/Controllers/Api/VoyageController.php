<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Voyage;
use Illuminate\Http\Request;

class VoyageController extends Controller
{
    //
    public function index(Request $request)
    {
        $query = Voyage::query();

        // 
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('titre', 'like', '%' . $search . '%')
                  ->orWhere('destination', 'like', '%' . $search . '%')
                  ->orWhere('description', 'like', '%' . $search . '%');
            });
        }

        //
        if ($request->has('destination')) {
            $query->where('destination', 'like', '%' . $request->destination . '%');
        }

        //
        if ($request->has('prix_max')) {
            $query->where('prix', '<=', $request->prix_max);
        }

        $voyages = $query->get();

        return response()->json($voyages);
    }

    //
    public function show($id)
    {
        $voyage = Voyage::findOrFail($id);
        return response()->json($voyage);
    }
}