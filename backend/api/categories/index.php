<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../helpers/slugify.php';
require_once '../../middleware/auth.php';

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $db->query(
        'SELECT c.*, COUNT(b.id) AS blog_count
         FROM blog_categories c
         LEFT JOIN blogs b ON b.category_id = c.id AND b.status = "published"
         GROUP BY c.id ORDER BY c.name ASC'
    );
    respond($stmt->fetchAll());
}

if ($method === 'POST') {
    requireAdmin();
    $input = json_decode(file_get_contents('php://input'), true);
    if (empty($input['name'])) error('Category name is required');
    $slug = generateUniqueSlug($input['name'], $db, 'blog_categories');
    $stmt = $db->prepare('INSERT INTO blog_categories (name, slug, description) VALUES (?,?,?)');
    $stmt->execute([$input['name'], $slug, $input['description'] ?? null]);
    respond(['message' => 'Category created', 'id' => (int)$db->lastInsertId(), 'slug' => $slug], 201);
}

if ($method === 'PUT') {
    requireAdmin();
    $id    = (int)($_GET['id'] ?? 0);
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$id) error('Category ID is required');
    $db->prepare('UPDATE blog_categories SET name=?, description=? WHERE id=?')
       ->execute([$input['name'], $input['description'] ?? null, $id]);
    respond(['message' => 'Category updated']);
}

if ($method === 'DELETE') {
    requireAdmin();
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) error('Category ID is required');
    $db->prepare('DELETE FROM blog_categories WHERE id=?')->execute([$id]);
    respond(['message' => 'Category deleted']);
}

methodNotAllowed();
