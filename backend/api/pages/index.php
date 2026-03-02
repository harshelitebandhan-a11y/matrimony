<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../helpers/slugify.php';
require_once '../../middleware/auth.php';

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $slug = $_GET['slug'] ?? null;
    if ($slug) {
        $stmt = $db->prepare("SELECT * FROM pages WHERE slug=? AND status='published'");
        $stmt->execute([$slug]);
        $page = $stmt->fetch();
        if (!$page) error('Page not found', 404);
        respond($page);
    }
    requireAdmin();
    $stmt = $db->query('SELECT id,title,slug,status,created_at FROM pages ORDER BY created_at DESC');
    respond($stmt->fetchAll());
}

if ($method === 'POST') {
    requireAdmin();
    $input = json_decode(file_get_contents('php://input'), true);
    if (empty($input['title'])) error('Title is required');
    $slug = generateUniqueSlug($input['title'], $db, 'pages');
    $db->prepare(
        'INSERT INTO pages (title,slug,content,status,meta_title,meta_desc,meta_keywords)
         VALUES (?,?,?,?,?,?,?)'
    )->execute([
        $input['title'], $slug,
        $input['content']       ?? null,
        $input['status']        ?? 'published',
        $input['meta_title']    ?? $input['title'],
        $input['meta_desc']     ?? null,
        $input['meta_keywords'] ?? null,
    ]);
    respond(['message' => 'Page created', 'id' => (int)$db->lastInsertId(), 'slug' => $slug], 201);
}

if ($method === 'PUT') {
    requireAdmin();
    $id = (int)($_GET['id'] ?? 0); if (!$id) error('ID required');
    $input  = json_decode(file_get_contents('php://input'), true);
    $fields=[]; $params=[];
    foreach (['title','content','status','meta_title','meta_desc','meta_keywords'] as $f) {
        if (array_key_exists($f,$input)) { $fields[]="{$f}=?"; $params[]=$input[$f]; }
    }
    if (empty($fields)) error('No fields to update');
    $params[]=$id;
    $db->prepare('UPDATE pages SET '.implode(',',$fields).' WHERE id=?')->execute($params);
    respond(['message' => 'Page updated']);
}

if ($method === 'DELETE') {
    requireAdmin();
    $id = (int)($_GET['id'] ?? 0); if (!$id) error('ID required');
    $db->prepare('DELETE FROM pages WHERE id=?')->execute([$id]);
    respond(['message' => 'Page deleted']);
}

methodNotAllowed();
