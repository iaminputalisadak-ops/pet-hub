<?php

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/Database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonError('Method not allowed', 405);
}

$data = getJsonInput();
$email = sanitizeEmail($data['email'] ?? '');

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonError('Please enter a valid email address', 422);
}

$db = Database::connect();

try {
    $stmt = $db->prepare('INSERT INTO newsletter_subscribers (email) VALUES (:email)');
    $stmt->execute(['email' => $email]);
    jsonResponse(['message' => 'Successfully subscribed!'], 201);
} catch (PDOException $e) {
    if ((int) $e->getCode() === 23000) {
        jsonResponse(['message' => 'You are already subscribed.'], 200);
    }
    jsonError('Unable to subscribe. Please try again.', 500);
}
