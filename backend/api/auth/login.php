<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../config/jwt.php';
require_once '../../helpers/response.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') methodNotAllowed();

$input = json_decode(file_get_contents('php://input'), true);

if (empty($input['email']) || empty($input['password'])) {
    error('Email and password are required');
}

$db   = (new Database())->connect();
$stmt = $db->prepare(
    'SELECT id, name, email, password, is_active, gender, profile_pic
     FROM users WHERE email = ?'
);
$stmt->execute([strtolower(trim($input['email']))]);
$user = $stmt->fetch();

if (!$user || !password_verify($input['password'], $user['password'])) {
    error('Invalid email or password', 401);
}
if (!$user['is_active']) error('Account has been deactivated', 403);

if (password_needs_rehash($user['password'], PASSWORD_BCRYPT, ['cost' => 12])) {
    $newHash = password_hash($input['password'], PASSWORD_BCRYPT, ['cost' => 12]);
    $db->prepare('UPDATE users SET password = ? WHERE id = ?')->execute([$newHash, $user['id']]);
}

$token = JWT::encode([
    'sub'   => $user['id'],
    'name'  => $user['name'],
    'email' => $user['email'],
    'role'  => 'user',
]);

unset($user['password']);
respond(['token' => $token, 'user' => $user]);
