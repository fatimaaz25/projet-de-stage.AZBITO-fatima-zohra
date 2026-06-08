<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\User;
use App\Models\Voyage;
use Illuminate\Support\Facades\Hash;

class VoyageTest extends TestCase
{
    use RefreshDatabase;

    // Test liste voyages publique
    public function test_liste_voyages_accessible_publiquement()
    {
        Voyage::create([
            'titre'              => 'Voyage à Paris',
            'description'        => 'Description test',
            'destination'        => 'Paris, France',
            'prix'               => 1500,
            'date_depart'        => '2026-06-01',
            'date_retour'        => '2026-06-08',
            'places_disponibles' => 20,
        ]);

        $response = $this->getJson('/api/voyages');

        $response->assertStatus(200)
                 ->assertJsonCount(1);
    }

    // Test détail voyage
    public function test_detail_voyage_accessible_publiquement()
    {
        $voyage = Voyage::create([
            'titre'              => 'Voyage à Dubai',
            'description'        => 'Description test',
            'destination'        => 'Dubai, UAE',
            'prix'               => 3000,
            'date_depart'        => '2026-07-01',
            'date_retour'        => '2026-07-08',
            'places_disponibles' => 15,
        ]);

        $response = $this->getJson("/api/voyages/{$voyage->id}");

        $response->assertStatus(200)
                 ->assertJsonPath('titre', 'Voyage à Dubai');
    }

    // Test admin peut créer voyage
    public function test_admin_peut_creer_voyage()
    {
        $admin = User::create([
            'name'     => 'Admin',
            'email'    => 'admin@agence.com',
            'password' => Hash::make('password123'),
            'role'     => 'admin',
        ]);

        $response = $this->actingAs($admin)->postJson('/api/admin/voyages', [
            'titre'              => 'Nouveau Voyage',
            'description'        => 'Description',
            'destination'        => 'Rome, Italie',
            'prix'               => 1200,
            'date_depart'        => '2026-08-01',
            'date_retour'        => '2026-08-08',
            'places_disponibles' => 10,
        ]);

        $response->assertStatus(201);
    }

    // Test client ne peut pas créer voyage
    public function test_client_ne_peut_pas_creer_voyage()
    {
        $client = User::create([
            'name'     => 'Client',
            'email'    => 'client@test.com',
            'password' => Hash::make('password123'),
            'role'     => 'client',
        ]);

        $response = $this->actingAs($client)->postJson('/api/admin/voyages', [
            'titre'              => 'Voyage non autorisé',
            'description'        => 'Description',
            'destination'        => 'Tokyo, Japon',
            'prix'               => 6000,
            'date_depart'        => '2026-09-01',
            'date_retour'        => '2026-09-08',
            'places_disponibles' => 5,
        ]);

        $response->assertStatus(403);
    }
}