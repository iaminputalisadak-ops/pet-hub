<?php

require_once __DIR__ . '/../../config/cors.php';
require_once __DIR__ . '/../../config/Database.php';

$slug = $_GET['slug'] ?? '';

if ($slug === '') {
    jsonError('Category slug is required', 400);
}

$db = Database::connect();

$stmt = $db->prepare('
    SELECT id, name, slug, description, icon, parent_id, sort_order
    FROM categories
    WHERE slug = :slug
    LIMIT 1
');
$stmt->execute(['slug' => $slug]);
$category = $stmt->fetch();

if (!$category) {
    jsonError('Category not found', 404);
}

$subStmt = $db->prepare('
    SELECT id, name, slug, description, icon, sort_order
    FROM categories
    WHERE parent_id = :parent_id
    ORDER BY sort_order ASC
');
$subStmt->execute(['parent_id' => $category['id']]);
$category['subcategories'] = $subStmt->fetchAll();

$prodStmt = $db->prepare('
    SELECT id, name, slug, description, image_url, affiliate_url, is_featured
    FROM products
    WHERE category_id = :category_id OR category_id IN (
        SELECT id FROM categories WHERE parent_id = :parent_id
    )
    ORDER BY sort_order ASC
    LIMIT 12
');
$prodStmt->execute(['category_id' => $category['id'], 'parent_id' => $category['id']]);
$category['products'] = $prodStmt->fetchAll();

jsonResponse($category);
