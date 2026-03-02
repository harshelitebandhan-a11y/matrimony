<?php
ini_set('display_errors', 0);
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../config/jwt.php';
require_once '../../helpers/response.php';
require_once '../../helpers/email.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') methodNotAllowed();

$db    = (new Database())->connect();
$input = json_decode(file_get_contents('php://input'), true);

// Validate required fields
if (empty($input['name']) || empty($input['email']) || empty($input['password'])) {
    error('Name, email and password are required');
}
if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
    error('Invalid email address');
}
if (strlen($input['password']) < 6) {
    error('Password must be at least 6 characters');
}

// Check duplicate email
$stmt = $db->prepare('SELECT id FROM users WHERE email = ?');
$stmt->execute([strtolower(trim($input['email']))]);
if ($stmt->fetch()) error('Email already registered');

// Create user with all fields
$hash = password_hash($input['password'], PASSWORD_BCRYPT, ['cost' => 12]);
$stmt = $db->prepare(
    'INSERT INTO users 
        (name, email, phone, password, gender, dob, religion, city, is_active, email_verified)
     VALUES 
        (?, ?, ?, ?, ?, ?, ?, ?, 1, 0)'
);
$stmt->execute([
    trim($input['name']),
    strtolower(trim($input['email'])),
    $input['phone']    ?? null,
    $hash,
    $input['gender']   ?? null,
    !empty($input['dob']) ? $input['dob'] : null,
    $input['religion'] ?? null,
    $input['city']     ?? null,
]);

$userId = (int)$db->lastInsertId();

// Generate JWT token
$token = JWT::encode([
    'sub'   => $userId,
    'name'  => trim($input['name']),
    'email' => strtolower(trim($input['email'])),
    'role'  => 'user',
]);

// Send welcome email
try {
    sendEmail(
        $input['email'],
        $input['name'],
        'Welcome to Sangam Vivah! 💍',
        welcomeEmailTemplate($input['name'])
    );
} catch (Exception $e) {
    // Silent fail
}

respond([
    'message' => 'Registration successful',
    'data'    => [
        'token' => $token,
        'user'  => [
            'id'       => $userId,
            'name'     => trim($input['name']),
            'email'    => strtolower(trim($input['email'])),
            'phone'    => $input['phone']    ?? null,
            'gender'   => $input['gender']   ?? null,
            'dob'      => $input['dob']      ?? null,
            'religion' => $input['religion'] ?? null,
            'city'     => $input['city']     ?? null,
            'role'     => 'user',
        ],
    ],
], 201);