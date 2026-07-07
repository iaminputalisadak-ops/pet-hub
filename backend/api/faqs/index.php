<?php

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/Database.php';

$pageSlug = $_GET['page'] ?? 'home';

$db = Database::connect();

$stmt = $db->prepare('
    SELECT id, question, answer, sort_order
    FROM faqs
    WHERE page_slug = :page_slug
    ORDER BY sort_order ASC
');
$stmt->execute(['page_slug' => $pageSlug]);

jsonResponse($stmt->fetchAll());
