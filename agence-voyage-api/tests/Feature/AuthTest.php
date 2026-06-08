<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    // Test inscription client
    public function test_client_peut_sinscrire()
    {
        $response = $this->postJson('/api/register', [
            'name'                  => 'Test Client',
            'email'                 => 'client@test.com',
            'password'              => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertStatus(201)
                 ->assertJsonStructure(['token', 'user']);
    }

    // Test connexion client
    public function test_client_peut_se_connecter()
    {
        User::create([
            'name'     => 'Test Client',
            'email'    => 'client@test.com',
            'password' => Hash::make('password123'),
            'role'     => 'client',
        ]);

        $response = $this->postJson('/api/login', [
            'email'    => 'client@test.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
                 ->assertJsonStructure(['token', 'user']);
    }

    // Test connexion avec mauvais mot de passe
    public function test_connexion_echoue_avec_mauvais_password()
    {
        User::create([
            'name'     => 'Test Client',
            'email'    => 'client@test.com',
            'password' => Hash::make('password123'),
            'role'     => 'client',
        ]);

        $response = $this->postJson('/api/login', [
            'email'    => 'client@test.com',
            'password' => 'mauvaispassword',
        ]);

        $response->assertStatus(401);
    }

    // Test connexion admin
    public function test_admin_peut_se_connecter()
    {
        User::create([
            'name'     => 'Admin',
            'email'    => 'admin@agence.com',
            'password' => Hash::make('password123'),
            'role'     => 'admin',
        ]);

        $response = $this->postJson('/api/login', [
            'email'    => 'admin@agence.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
                 ->assertJsonPath('user.role', 'admin');
    }
}