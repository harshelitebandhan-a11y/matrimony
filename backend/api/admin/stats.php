<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../middleware/auth.php';

requireAdmin();
if ($_SERVER['REQUEST_METHOD'] !== 'GET') methodNotAllowed();

$db = (new Database())->connect();

respond([
    'users'         => (int)$db->query('SELECT COUNT(*) FROM users')->fetchColumn(),
    'active_users'  => (int)$db->query('SELECT COUNT(*) FROM users WHERE is_active=1')->fetchColumn(),
    'blogs'         => (int)$db->query("SELECT COUNT(*) FROM blogs WHERE status='published'")->fetchColumn(),
    'draft_blogs'   => (int)$db->query("SELECT COUNT(*) FROM blogs WHERE status='draft'")->fetchColumn(),
    'castes'        => (int)$db->query('SELECT COUNT(*) FROM castes')->fetchColumn(),
    'countries'     => (int)$db->query('SELECT COUNT(*) FROM countries')->fetchColumn(),
    'pages'         => (int)$db->query('SELECT COUNT(*) FROM pages')->fetchColumn(),
    'new_enquiries' => (int)$db->query("SELECT COUNT(*) FROM enquiries WHERE status='new'")->fetchColumn(),
    'total_enquiries' => (int)$db->query('SELECT COUNT(*) FROM enquiries')->fetchColumn(),
    'recent_users'  => $db->query(
        'SELECT id, name, email, created_at FROM users ORDER BY created_at DESC LIMIT 5'
    )->fetchAll(),
]);
