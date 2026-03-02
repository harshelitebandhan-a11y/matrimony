<?php
ini_set('display_errors', 0);
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') methodNotAllowed();

$db    = (new Database())->connect();
$input = json_decode(file_get_contents('php://input'), true);

if (empty($input['token']) || empty($input['password'])) {
    error('Token and new password are required');
}
if (strlen($input['password']) < 6) {
    error('Password must be at least 6 characters');
}

// Find token
$stmt = $db->prepare(
    'SELECT * FROM password_resets WHERE token = ? AND expires_at > NOW() LIMIT 1'
);
$stmt->execute([$input['token']]);
$reset = $stmt->fetch();

if (!$reset) error('Invalid or expired reset link. Please request a new one.');

// Update password
$hash = password_hash($input['password'], PASSWORD_BCRYPT, ['cost' => 12]);
$db->prepare('UPDATE users SET password = ? WHERE email = ?')
   ->execute([$hash, $reset['email']]);

// Delete used token
$db->prepare('DELETE FROM password_resets WHERE email = ?')
   ->execute([$reset['email']]);

respond(['message' => 'Password reset successfully. You can now login.']);