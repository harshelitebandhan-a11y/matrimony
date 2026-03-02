<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';

$db   = (new Database())->connect();
$slug = $_GET['slug'] ?? null;

if (!$slug) error('Slug is required');

$stmt = $db->prepare(
    'SELECT * FROM countries WHERE slug = ? AND is_active = 1 LIMIT 1'
);
$stmt->execute([$slug]);
$country = $stmt->fetch();

if (!$country) error('Country not found', 404);

respond(['country' => $country]);
