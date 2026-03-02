<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../helpers/slugify.php';
require_once '../../middleware/auth.php';

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $page     = max(1, (int)($_GET['page']     ?? 1));
    $limit    = min(50,  (int)($_GET['limit']   ?? 10));
    $offset   = ($page - 1) * $limit;
    $catSlug  = $_GET['category'] ?? null;
    $search   = $_GET['search']   ?? null;

    $where  = "b.status = 'published'";
    $params = [];

    if ($catSlug) {
        $where   .= ' AND c.slug = ?';
        $params[] = $catSlug;
    }
    if ($search) {
        $where   .= ' AND (b.title LIKE ? OR b.excerpt LIKE ?)';
        $params[] = "%{$search}%";
        $params[] = "%{$search}%";
    }

    $stmt = $db->prepare(
        "SELECT b.id, b.title, b.slug, b.excerpt, b.featured_image,
                b.views, b.published_at,
                c.name AS category_name, c.slug AS category_slug
         FROM blogs b
         LEFT JOIN blog_categories c ON b.category_id = c.id
         WHERE {$where}
         ORDER BY b.published_at DESC
         LIMIT ? OFFSET ?"
    );
    $stmt->execute([...$params, $limit, $offset]);
    $blogs = $stmt->fetchAll();

    // Increment views is done on single blog fetch, not here
    $countStmt = $db->prepare(
        "SELECT COUNT(*) FROM blogs b
         LEFT JOIN blog_categories c ON b.category_id = c.id
         WHERE {$where}"
    );
    $countStmt->execute($params);
    $total = (int)$countStmt->fetchColumn();

    respond([
        'blogs' => $blogs,
        'total' => $total,
        'page'  => $page,
        'pages' => (int)ceil($total / $limit),
    ]);
}

if ($method === 'POST') {
    requireAdmin();
    $input = json_decode(file_get_contents('php://input'), true);

    if (empty($input['title']) || empty($input['content'])) {
        error('Title and content are required');
    }

    $slug = generateUniqueSlug($input['title'], $db, 'blogs');

    $stmt = $db->prepare(
        'INSERT INTO blogs
           (category_id, admin_id, title, slug, excerpt, content,
            featured_image, status, meta_title, meta_desc, meta_keywords, published_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)'
    );
    $status      = $input['status'] ?? 'draft';
    $publishedAt = $status === 'published' ? date('Y-m-d H:i:s') : null;

    $stmt->execute([
        $input['category_id']    ?? null,
        $input['admin_id']       ?? null,
        $input['title'],
        $slug,
        $input['excerpt']        ?? null,
        $input['content'],
        $input['featured_image'] ?? null,
        $status,
        $input['meta_title']     ?? $input['title'],
        $input['meta_desc']      ?? null,
        $input['meta_keywords']  ?? null,
        $publishedAt,
    ]);

    respond(['message' => 'Blog created', 'id' => (int)$db->lastInsertId(), 'slug' => $slug], 201);
}

methodNotAllowed();
