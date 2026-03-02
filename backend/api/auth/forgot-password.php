<?php
ini_set('display_errors', 0);
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../helpers/email.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') methodNotAllowed();

$db    = (new Database())->connect();
$input = json_decode(file_get_contents('php://input'), true);

if (empty($input['email'])) error('Email is required');

$email = strtolower(trim($input['email']));

// Check user exists
$stmt = $db->prepare('SELECT id, name FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch();

// Always respond success (security — don't reveal if email exists)
if (!$user) {
    respond(['message' => 'If this email exists, a reset link has been sent.']);
}

// Delete old tokens for this email
$db->prepare('DELETE FROM password_resets WHERE email = ?')->execute([$email]);

// Generate token
$token     = bin2hex(random_bytes(32));
$expiresAt = date('Y-m-d H:i:s', time() + 3600); // 1 hour

$db->prepare(
    'INSERT INTO password_resets (email, token, expires_at) VALUES (?, ?, ?)'
)->execute([$email, $token, $expiresAt]);

// Send email
$resetLink = "https://sangamvivah.in/reset-password?token={$token}";

try {
    sendEmail(
        $email,
        $user['name'],
        'Reset Your Sangam Vivah Password',
        forgotPasswordEmailTemplate($user['name'], $resetLink)
    );
} catch (Exception $e) {
    error('Failed to send email. Please try again.');
}

respond(['message' => 'If this email exists, a reset link has been sent.']);