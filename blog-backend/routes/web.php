<?php

/** @var \Laravel\Lumen\Routing\Router $router */

/*
|--------------------------------------------------------------------------
| Application Routes
|--------------------------------------------------------------------------
|
| Here is where you can register all of the routes for an application.
| It is a breeze. Simply tell Lumen the URIs it should respond to
| and give it the Closure to call when that URI is requested.
|
*/
$router->options('/{any:.*}', function () {
    return response('OK', 200, [
        'Access-Control-Allow-Origin' => '*',
        'Access-Control-Allow-Methods' => 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers' => 'Content-Type, Authorization, X-Requested-With, Accept, Origin',
    ]);
});

$router->get('/', function () use ($router) {
    return $router->app->version();
});

$router->post('/api/register', 'AuthController@register');
$router->post('/api/login', 'AuthController@login');

$router->group(['middleware' => 'auth'], function () use ($router) {
    $router->get('/api/posts', 'PostController@index');
    $router->get('/api/posts/{id}', 'PostController@show');
    $router->post('/api/posts', 'PostController@store');
});

$router->get('/test-redis', function () {
    try {
        \Illuminate\Support\Facades\Cache::put('foo', 'bar', 10);
        return response()->json([
            'status' => 'ok',
            'foo' => \Illuminate\Support\Facades\Cache::get('foo')
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'status' => 'error',
            'message' => $e->getMessage()
        ], 500);
    }
});