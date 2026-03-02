<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../helpers/slugify.php';
require_once '../../middleware/auth.php';

requireAdmin();

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];
$id     = (int)($_GET['id'] ?? 0);
if (!$id) error('Blog ID is required');

if ($method === 'GET') {
    $stmt = $db->prepare('SELECT b.*, c.name AS category_name FROM blogs b LEFT JOIN blog_categories c ON b.category_id = c.id WHERE b.id = ?');
    $stmt->execute([$id]);
    $blog = $stmt->fetch();
    if (!$blog) error('Blog not found', 404);
    respond($blog);
}

if ($method === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);

    $fields = [];
    $params = [];
    $allowed = ['category_id', 'title', 'excerpt', 'content', 'featured_image',
                'status', 'meta_title', 'meta_desc', 'meta_keywords'];

    foreach ($allowed as $f) {
        if (array_key_exists($f, $input)) {
            $fields[] = "{$f} = ?";
            $params[] = $input[$f];
        }
    }

    if (isset($input['title'])) {
        $slug      = generateUniqueSlug($input['title'], $db, 'blogs', $id);
        $fields[]  = 'slug = ?';
        $params[]  = $slug;
    }

    if (isset($input['status']) && $input['status'] === 'published') {
        // Only set published_at if it wasn't already published
        $check = $db->prepare("SELECT published_at FROM blogs WHERE id = ?");
        $check->execute([$id]);
        $existing = $check->fetchColumn();
        if (!$existing) {
            $fields[] = 'published_at = ?';
            $params[] = date('Y-m-d H:i:s');
        }
    }

    if (empty($fields)) error('No fields to update');
    $params[] = $id;
    $db->prepare('UPDATE blogs SET ' . implode(', ', $fields) . ' WHERE id = ?')->execute($params);
    respond(['message' => 'Blog updated']);
}

if ($method === 'DELETE') {
    $stmt = $db->prepare('DELETE FROM blogs WHERE id = ?');
    $stmt->execute([$id]);
    if (!$stmt->rowCount()) error('Blog not found', 404);
    respond(['message' => 'Blog deleted']);
}

methodNotAllowed();
