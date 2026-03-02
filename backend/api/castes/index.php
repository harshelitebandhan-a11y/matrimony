<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../helpers/slugify.php';
require_once '../../middleware/auth.php';

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $religion = $_GET['religion'] ?? null;
    $sql    = 'SELECT * FROM castes WHERE is_active = 1';
    $params = [];
    if ($religion) { $sql .= ' AND religion = ?'; $params[] = $religion; }
    $sql .= ' ORDER BY name ASC';
    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    respond($stmt->fetchAll());
}

if ($method === 'POST') {
    requireAdmin();
    $input = json_decode(file_get_contents('php://input'), true);
    if (empty($input['name'])) error('Caste name is required');
    $slug = generateUniqueSlug($input['name'], $db, 'castes');
    $stmt = $db->prepare(
        'INSERT INTO castes (name, slug, religion, description, banner_image, meta_title, meta_desc, meta_keywords)
         VALUES (?,?,?,?,?,?,?,?)'
    );
    $stmt->execute([
        $input['name'], $slug,
        $input['religion']      ?? null,
        $input['description']   ?? null,
        $input['banner_image']  ?? null,
        $input['meta_title']    ?? $input['name'] . ' Matrimony',
        $input['meta_desc']     ?? null,
        $input['meta_keywords'] ?? null,
    ]);
    respond(['message' => 'Caste created', 'id' => (int)$db->lastInsertId(), 'slug' => $slug], 201);
}

if ($method === 'PUT') {
    requireAdmin();
    $id    = (int)($_GET['id'] ?? 0);
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$id) error('Caste ID is required');
    $fields = []; $params = [];
    $allowed = ['name','religion','description','banner_image','meta_title','meta_desc','meta_keywords','is_active'];
    foreach ($allowed as $f) {
        if (array_key_exists($f, $input)) { $fields[] = "{$f}=?"; $params[] = $input[$f]; }
    }
    if (empty($fields)) error('No fields to update');
    $params[] = $id;
    $db->prepare('UPDATE castes SET ' . implode(',', $fields) . ' WHERE id=?')->execute($params);
    respond(['message' => 'Caste updated']);
}

if ($method === 'DELETE') {
    requireAdmin();
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) error('Caste ID required');
    $db->prepare('DELETE FROM castes WHERE id=?')->execute([$id]);
    respond(['message' => 'Caste deleted']);
}

methodNotAllowed();
