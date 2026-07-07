<?php

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = rtrim($uri, '/');

$routes = [
    '/api/categories' => __DIR__ . '/api/categories/index.php',
    '/api/posts' => __DIR__ . '/api/posts/index.php',
    '/api/products' => __DIR__ . '/api/products/index.php',
    '/api/faqs' => __DIR__ . '/api/faqs/index.php',
    '/api/newsletter/subscribe' => __DIR__ . '/api/newsletter/subscribe.php',
    '/api/contact' => __DIR__ . '/api/contact/submit.php',
    '/' => __DIR__ . '/index.php',
];

if (isset($routes[$uri])) {
    require $routes[$uri];
    return true;
}

if (preg_match('#^/api/categories/([a-z0-9-]+)$#', $uri, $matches)) {
    $_GET['slug'] = $matches[1];
    require __DIR__ . '/api/categories/show.php';
    return true;
}

if (preg_match('#^/api/posts/([a-z0-9-]+)$#', $uri, $matches)) {
    $_GET['slug'] = $matches[1];
    require __DIR__ . '/api/posts/show.php';
    return true;
}

http_response_code(404);
header('Content-Type: application/json');
echo json_encode(['error' => 'Not found']);
return true;
