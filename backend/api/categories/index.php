<?php

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/Database.php';

$db = Database::connect();

$parentOnly = isset($_GET['parent_only']) && $_GET['parent_only'] === '1';

if ($parentOnly) {
    $stmt = $db->query('
        SELECT id, name, slug, description, icon, sort_order
        FROM categories
        WHERE parent_id IS NULL
        ORDER BY sort_order ASC
    ');
    jsonResponse($stmt->fetchAll());
}

$stmt = $db->query('
    SELECT c.id, c.name, c.slug, c.description, c.icon, c.parent_id, c.sort_order,
           p.name AS parent_name, p.slug AS parent_slug
    FROM categories c
    LEFT JOIN categories p ON c.parent_id = p.id
    ORDER BY c.sort_order ASC
');

jsonResponse($stmt->fetchAll());
