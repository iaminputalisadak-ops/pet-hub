<?php

require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../config/Database.php';

$slug = $_GET['slug'] ?? '';

if ($slug === '') {
    jsonError('Post slug is required', 400);
}

$db = Database::connect();

$stmt = $db->prepare('
    SELECT p.*, c.name AS category_name, c.slug AS category_slug
    FROM posts p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.slug = :slug AND p.published_at IS NOT NULL
    LIMIT 1
');
$stmt->execute(['slug' => $slug]);
$post = $stmt->fetch();

if (!$post) {
    jsonError('Post not found', 404);
}

jsonResponse($post);
