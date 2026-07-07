<?php

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/Database.php';

$db = Database::connect();

$featured = isset($_GET['featured']) && $_GET['featured'] === '1';
$categorySlug = $_GET['category'] ?? '';
$limit = min((int) ($_GET['limit'] ?? 20), 50);

$sql = '
    SELECT pr.id, pr.name, pr.slug, pr.description, pr.image_url, pr.affiliate_url,
           pr.is_featured, c.name AS category_name, c.slug AS category_slug
    FROM products pr
    LEFT JOIN categories c ON pr.category_id = c.id
    WHERE 1=1
';
$params = [];

if ($featured) {
    $sql .= ' AND pr.is_featured = 1';
}

if ($categorySlug !== '') {
    $sql .= ' AND c.slug = :category_slug';
    $params['category_slug'] = $categorySlug;
}

$sql .= ' ORDER BY pr.sort_order ASC LIMIT :limit';

$stmt = $db->prepare($sql);
foreach ($params as $key => $value) {
    $stmt->bindValue(":$key", $value);
}
$stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
$stmt->execute();

jsonResponse($stmt->fetchAll());
