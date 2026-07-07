<?php

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/Database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonError('Method not allowed', 405);
}

$data = getJsonInput();
$name = sanitizeString($data['name'] ?? '');
$email = sanitizeEmail($data['email'] ?? '');
$subject = sanitizeString($data['subject'] ?? '');
$message = sanitizeString($data['message'] ?? '');

if ($name === '' || $email === '' || $message === '') {
    jsonError('Name, email, and message are required', 422);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonError('Please enter a valid email address', 422);
}

$db = Database::connect();

$stmt = $db->prepare('
    INSERT INTO contact_messages (name, email, subject, message)
    VALUES (:name, :email, :subject, :message)
');
$stmt->execute([
    'name' => $name,
    'email' => $email,
    'subject' => $subject,
    'message' => $message,
]);

jsonResponse(['message' => 'Thank you! We will get back to you soon.'], 201);
