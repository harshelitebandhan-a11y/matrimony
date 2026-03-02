<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') methodNotAllowed();

$slug = trim($_GET['slug'] ?? '');
if (!$slug) error('Slug is required');

$db   = (new Database())->connect();
$stmt = $db->prepare(
    "SELECT b.*, c.name AS category_name, c.slug AS category_slug
     FROM blogs b
     LEFT JOIN blog_categories c ON b.category_id = c.id
     WHERE b.slug = ? AND b.status = 'published'"
);
$stmt->execute([$slug]);
$blog = $stmt->fetch();
if (!$blog) error('Blog not found', 404);

// Increment view count
$db->prepare('UPDATE blogs SET views = views + 1 WHERE id = ?')->execute([$blog['id']]);
$blog['views'] = (int)$blog['views'] + 1;

// Related posts
$related = $db->prepare(
    "SELECT id, title, slug, featured_image, published_at
     FROM blogs
     WHERE category_id = ? AND id != ? AND status = 'published'
     ORDER BY published_at DESC LIMIT 3"
);
$related->execute([$blog['category_id'], $blog['id']]);
$blog['related'] = $related->fetchAll();

respond($blog);
