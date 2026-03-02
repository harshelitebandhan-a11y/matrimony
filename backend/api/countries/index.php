<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../helpers/slugify.php';
require_once '../../middleware/auth.php';

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $db->query('SELECT * FROM countries WHERE is_active=1 ORDER BY name ASC');
    respond($stmt->fetchAll());
}

if ($method === 'POST') {
    requireAdmin();
    $input = json_decode(file_get_contents('php://input'), true);
    if (empty($input['name'])) error('Country name is required');
    $slug = generateUniqueSlug($input['name'], $db, 'countries');
    $stmt = $db->prepare(
        'INSERT INTO countries (name, slug, code, description, banner_image, meta_title, meta_desc, meta_keywords)
         VALUES (?,?,?,?,?,?,?,?)'
    );
    $stmt->execute([
        $input['name'], $slug,
        $input['code']          ?? null,
        $input['description']   ?? null,
        $input['banner_image']  ?? null,
        $input['meta_title']    ?? $input['name'] . ' Matrimony',
        $input['meta_desc']     ?? null,
        $input['meta_keywords'] ?? null,
    ]);
    respond(['message' => 'Country created', 'id' => (int)$db->lastInsertId(), 'slug' => $slug], 201);
}

if ($method === 'PUT') {
    requireAdmin();
    $id = (int)($_GET['id'] ?? 0); if (!$id) error('ID required');
    $input = json_decode(file_get_contents('php://input'), true);
    $fields=[]; $params=[];
    foreach (['name','code','description','banner_image','meta_title','meta_desc','meta_keywords','is_active'] as $f) {
        if (array_key_exists($f,$input)) { $fields[]="{$f}=?"; $params[]=$input[$f]; }
    }
    if (empty($fields)) error('No fields to update');
    $params[]=$id;
    $db->prepare('UPDATE countries SET '.implode(',',$fields).' WHERE id=?')->execute($params);
    respond(['message' => 'Country updated']);
}

if ($method === 'DELETE') {
    requireAdmin();
    $id = (int)($_GET['id'] ?? 0); if (!$id) error('ID required');
    $db->prepare('DELETE FROM countries WHERE id=?')->execute([$id]);
    respond(['message' => 'Country deleted']);
}

methodNotAllowed();
