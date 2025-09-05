<?php
namespace Tests;
use Laravel\Lumen\Testing\DatabaseMigrations;

class AuthTest extends TestCase
{
    use DatabaseMigrations;

    /** @test */
    public function it_registers_a_user()
    {
        $this->post('/api/register', [
            'name' => 'Alice',
            'email' => 'alice@example.com',
            'password' => 'secret123',
        ])
        ->seeStatusCode(201)
        ->seeJsonContains(['message' => 'User registered successfully']);
    }

    /** @test */
    public function it_fails_with_duplicate_email()
    {
        $this->post('/api/register', [
            'name' => 'Alice',
            'email' => 'alice@example.com',
            'password' => 'secret123',
        ]);

        $this->post('/api/register', [
            'name' => 'Alice',
            'email' => 'alice@example.com',
            'password' => 'secret123',
        ])
        ->seeStatusCode(422);
    }

    /** @test */
    public function it_logs_in_a_user()
    {
        $this->post('/api/register', [
            'name' => 'Bob',
            'email' => 'bob@example.com',
            'password' => 'secret123',
        ]);

        $this->post('/api/login', [
            'email' => 'bob@example.com',
            'password' => 'secret123',
        ])
        ->seeStatusCode(200)
        ->seeJsonStructure(['token']);
    }
}
