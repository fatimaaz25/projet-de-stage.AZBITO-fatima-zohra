<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'nom'     => 'required|string|max:255',
            'email'   => 'required|email',
            'message' => 'required|string',
        ]);
    
        $contact = Contact::create([
            'user_id' => $request->user() ? $request->user()->id : null,
            'nom'     => $request->nom,
            'email'   => $request->email,
            'message' => $request->message,
        ]);
    
        return response()->json([
            'message' => 'Message envoyé avec succès',
            'contact' => $contact
        ], 201);
    }
}