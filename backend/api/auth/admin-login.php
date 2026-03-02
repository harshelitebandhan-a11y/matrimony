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
$stmt = $db->prepare('SELECT id, name, email, password, role, is_active FROM admins WHERE email = ?');
$stmt->execute([strtolower(trim($input['email']))]);
$admin = $stmt->fetch();

if (!$admin || !password_verify($input['password'], $admin['password'])) {
    error('Invalid credentials', 401);
}
if (!$admin['is_active']) error('Admin account is deactivated', 403);

$token = JWT::encode([
    'sub'   => $admin['id'],
    'name'  => $admin['name'],
    'email' => $admin['email'],
    'role'  => $admin['role'],
]);

unset($admin['password']);
respond(['token' => $token, 'admin' => $admin]);
