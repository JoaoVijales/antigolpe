<?php
use FastRoute\RouteCollector;

return function (RouteCollector $r) {
    // Rotas da API
    $r->addGroup('/api', function (RouteCollector $r) {
        $r->addGroup('/auth', function (RouteCollector $r) {
        });
    });

    // Rotas Web
    $r->addGroup('', function (RouteCollector $r) {
        $r->addRoute('GET', '/', [App\Controllers\HomeController::class, 'index']);
        $r->addRoute('GET', '/404', [App\Controllers\HomeController::class, 'notFound']);
    });
};