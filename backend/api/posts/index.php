<?php

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/Database.php';

$db = Database::connect();

$type = $_GET['type'] ?? '';
$limit = min((int) ($_GET['limit'] ?? 10), 50);
$categorySlug = $_GET['category'] ?? '';

$sql = '
    SELECT p.id, p.title, p.slug, p.excerpt, p.post_type, p.published_at,
           c.name AS category_name, c.slug AS category_slug
    FROM posts p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.published_at IS NOT NULL AND p.published_at <= NOW()
';
$params = [];

if ($type !== '' && in_array($type, ['guide', 'blog'], true)) {
    $sql .= ' AND p.post_type = :type';
    $params['type'] = $type;
}

if ($categorySlug !== '') {
    $sql .= ' AND c.slug = :category_slug';
    $params['category_slug'] = $categorySlug;
}

$sql .= ' ORDER BY p.published_at DESC LIMIT :limit';

$stmt = $db->prepare($sql);
foreach ($params as $key => $value) {
    $stmt->bindValue(":$key", $value);
}
$stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
$stmt->execute();

jsonResponse($stmt->fetchAll());
