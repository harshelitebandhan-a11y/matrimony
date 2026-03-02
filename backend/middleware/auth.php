<?php
require_once __DIR__ . '/../config/jwt.php';
require_once __DIR__ . '/../helpers/response.php';

function getAuthToken(): ?string {
    // Method 1: Standard header
    if (!empty($_SERVER['HTTP_AUTHORIZATION'])) {
        return $_SERVER['HTTP_AUTHORIZATION'];
    }
    // Method 2: Apache alternative
    if (!empty($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        return $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
    }
    // Method 3: getallheaders()
    $headers = getallheaders();
    foreach ($headers as $key => $value) {
        if (strtolower($key) === 'authorization') {
            return $value;
        }
    }
    return null;
}

function requireAuth(): array {
    $authHeader = getAuthToken();

    if (!$authHeader || !str_starts_with($authHeader, 'Bearer ')) {
        error('Unauthorized: No token provided', 401);
    }

    $token   = substr($authHeader, 7);
    $payload = JWT::decode($token);

    if (!$payload) {
        error('Unauthorized: Invalid or expired token', 401);
    }
    return $payload;
}

function requireAdmin(): array {
    $payload = requireAuth();
    if (!in_array($payload['role'] ?? '', ['admin', 'superadmin'], true)) {
        error('Forbidden: Admin access required', 403);
    }
    return $payload;
}