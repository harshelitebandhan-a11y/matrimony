<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../middleware/auth.php';

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    requireAdmin();
    $page   = max(1, (int)($_GET['page']   ?? 1));
    $limit  = min(100, (int)($_GET['limit'] ?? 20));
    $offset = ($page - 1) * $limit;
    $search = $_GET['search'] ?? '';

    $where  = '1=1';
    $params = [];
    if ($search) {
        $where   .= ' AND (name LIKE ? OR email LIKE ?)';
        $params[] = "%{$search}%";
        $params[] = "%{$search}%";
    }

    $stmt = $db->prepare(
        "SELECT u.id, u.name, u.email, u.phone, u.gender, u.dob, u.city,
                u.is_active, u.email_verified, u.created_at,
                c.name AS caste_name, co.name AS country_name
         FROM users u
         LEFT JOIN castes   c  ON u.caste_id   = c.id
         LEFT JOIN countries co ON u.country_id = co.id
         WHERE {$where}
         ORDER BY u.created_at DESC
         LIMIT ? OFFSET ?"
    );
    $stmt->execute([...$params, $limit, $offset]);
    $users = $stmt->fetchAll();

    $countStmt = $db->prepare("SELECT COUNT(*) FROM users WHERE {$where}");
    $countStmt->execute($params);
    $total = (int)$countStmt->fetchColumn();

    respond(['users' => $users, 'total' => $total, 'page' => $page, 'pages' => (int)ceil($total / $limit)]);
}

if ($method === 'POST') {
    requireAdmin();
    $input = json_decode(file_get_contents('php://input'), true);
    foreach (['name', 'email', 'password', 'gender'] as $f) {
        if (empty($input[$f])) error("Field '{$f}' is required");
    }
    $check = $db->prepare('SELECT id FROM users WHERE email = ?');
    $check->execute([$input['email']]);
    if ($check->fetch()) error('Email already exists', 409);

    $hash = password_hash($input['password'], PASSWORD_BCRYPT, ['cost' => 12]);
    $stmt = $db->prepare(
        'INSERT INTO users (name, email, password, gender, phone, city, caste_id, country_id)
         VALUES (?,?,?,?,?,?,?,?)'
    );
    $stmt->execute([
        $input['name'], $input['email'], $hash, $input['gender'],
        $input['phone'] ?? null, $input['city'] ?? null,
        $input['caste_id'] ?? null, $input['country_id'] ?? null,
    ]);
    respond(['message' => 'User created', 'id' => (int)$db->lastInsertId()], 201);
}

methodNotAllowed();
