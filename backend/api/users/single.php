<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../middleware/auth.php';

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];
$id     = (int)($_GET['id'] ?? 0);
if (!$id) error('User ID is required');

if ($method === 'GET') {
    $auth = requireAuth();
    // Users can only see own profile; admins can see all
    if ($auth['role'] === 'user' && $auth['sub'] !== $id) {
        error('Forbidden', 403);
    }
    $stmt = $db->prepare(
        'SELECT u.id, u.name, u.email, u.phone, u.gender, u.dob, u.city, u.bio,
                u.profile_pic, u.is_active, u.email_verified, u.created_at,
                c.name AS caste_name, co.name AS country_name
         FROM users u
         LEFT JOIN castes    c ON u.caste_id   = c.id
         LEFT JOIN countries co ON u.country_id = co.id
         WHERE u.id = ?'
    );
    $stmt->execute([$id]);
    $user = $stmt->fetch();
    if (!$user) error('User not found', 404);
    respond($user);
}

if ($method === 'PUT') {
    $auth = requireAuth();
    if ($auth['role'] === 'user' && $auth['sub'] !== $id) error('Forbidden', 403);

    $input = json_decode(file_get_contents('php://input'), true);
    $fields = [];
    $params = [];

    $allowed = ['name', 'phone', 'gender', 'dob', 'religion', 'city', 'bio',
                'caste_id', 'country_id', 'profile_pic'];

    // Admin-only fields
    if (in_array($auth['role'], ['admin', 'superadmin'])) {
        $allowed[] = 'is_active';
        $allowed[] = 'email_verified';
    }

    foreach ($allowed as $f) {
        if (array_key_exists($f, $input)) {
            $fields[] = "{$f} = ?";
            $params[] = $input[$f];
        }
    }
    if (empty($fields)) error('No fields to update');

    $params[] = $id;
    $db->prepare("UPDATE users SET " . implode(', ', $fields) . " WHERE id = ?")
       ->execute($params);
    respond(['message' => 'User updated']);
}

if ($method === 'DELETE') {
    requireAdmin();
    $stmt = $db->prepare('DELETE FROM users WHERE id = ?');
    $stmt->execute([$id]);
    if (!$stmt->rowCount()) error('User not found', 404);
    respond(['message' => 'User deleted']);
}

methodNotAllowed();
