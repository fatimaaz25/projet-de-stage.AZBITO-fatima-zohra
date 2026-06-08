<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contact;

class AdminContactController extends Controller
{
    // كل الmessages
    public function index()
    {
        return response()->json(Contact::orderBy('created_at', 'desc')->get());
    }

    // حذف message
    public function destroy($id)
    {
        Contact::findOrFail($id)->delete();

        return response()->json([
            'message' => 'Message supprimé avec succès'
        ]);
    }
}