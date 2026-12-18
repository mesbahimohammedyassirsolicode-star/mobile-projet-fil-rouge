<?php

namespace Tests\Feature;

use Tests\TestCase;

class HelloWorldTest extends TestCase
{
    public function test_hello_route_returns_hello_world_message(): void
    {
        $response = $this->get('/hello');

        $response->assertOk();
        $response->assertSee('Hello World');
        $response->assertSee('Smart Tourism');
    }
}
