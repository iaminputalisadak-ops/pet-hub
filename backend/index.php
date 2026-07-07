<?php

require_once __DIR__ . '/config/cors.php';
require_once __DIR__ . '/config/Database.php';

try {
    $db = Database::connect();
    $db->query('SELECT 1');
    jsonResponse(['status' => 'ok', 'message' => 'Pet Hub API is running']);
} catch (Throwable $e) {
    jsonError('Database connection failed', 503);
}
