<?php
ini_set('display_errors', 0);
require_once '../../config/cors.php';
require_once '../../helpers/response.php';
require_once '../../middleware/auth.php';

requireAdmin();

$folder  = $_GET['folder'] ?? 'blogs';
$allowed = ['blogs', 'profiles', 'banners'];
if (!in_array($folder, $allowed)) error('Invalid folder');

if (empty($_FILES['image'])) error('No image uploaded');

$file         = $_FILES['image'];
$maxSize      = 5 * 1024 * 1024;
$allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

if ($file['error'] !== UPLOAD_ERR_OK) error('Upload error: ' . $file['error']);
if ($file['size'] > $maxSize)         error('Image too large. Max 5MB.');

$finfo    = finfo_open(FILEINFO_MIME_TYPE);
$mimeType = finfo_file($finfo, $file['tmp_name']);
finfo_close($finfo);

if (!in_array($mimeType, $allowedTypes)) error('Invalid image type.');
if (!getimagesize($file['tmp_name']))    error('Invalid image file.');

$ext      = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$filename = 'img_' . uniqid('', true) . '.' . $ext;

// ── Path: go up from /backend/api/upload/ to /backend/uploads/ ──
// This works on BOTH localhost and live server regardless of subfolder
$uploadDir = dirname(__DIR__, 2) . '/uploads/' . $folder . '/';

if (!is_dir($uploadDir)) {
    if (!mkdir($uploadDir, 0755, true)) {
        error('Failed to create upload directory. Check permissions.');
    }
}

if (!move_uploaded_file($file['tmp_name'], $uploadDir . $filename)) {
    error('Failed to save image. Check folder permissions (755).');
}

// ── URL: detect subfolder automatically ──
$protocol = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ? 'https' : 'http';
$host     = $_SERVER['HTTP_HOST'];

// SCRIPT_NAME = /matrimony-fullstack (3)/backend/api/upload/image.php
// Extract everything before /backend/
$scriptName = str_replace('\\', '/', $_SERVER['SCRIPT_NAME']);
$pos        = strpos($scriptName, '/backend/');
$prefix     = $pos !== false ? substr($scriptName, 0, $pos) : '';

// On live server $prefix will be '' (empty)
// On localhost   $prefix will be '/matrimony-fullstack (3)'
$imageUrl = $protocol . '://' . $host . $prefix . '/backend/uploads/' . $folder . '/' . $filename;

respond([
    'data' => [
        'url'      => $imageUrl,
        'filename' => $filename,
        'folder'   => $folder,
    ]
]);