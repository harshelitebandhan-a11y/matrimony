<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');

$authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? 'NOT FOUND';
$headers = getallheaders();

echo json_encode([
    'HTTP_AUTHORIZATION' => $authHeader,
    'all_headers' => $headers
]);
