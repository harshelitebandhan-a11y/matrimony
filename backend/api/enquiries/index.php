<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';
require_once '../../helpers/response.php';
require_once '../../middleware/auth.php';

$db     = (new Database())->connect();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    requireAdmin();
    $status = $_GET['status'] ?? null;
    $page   = max(1, (int)($_GET['page']  ?? 1));
    $limit  = min(50,  (int)($_GET['limit'] ?? 20));
    $offset = ($page - 1) * $limit;

    $where  = '1=1'; $params = [];
    if ($status) { $where .= ' AND status=?'; $params[] = $status; }

    $stmt = $db->prepare("SELECT * FROM enquiries WHERE {$where} ORDER BY created_at DESC LIMIT ? OFFSET ?");
    $stmt->execute([...$params, $limit, $offset]);
    $rows = $stmt->fetchAll();

    $total = (int)$db->prepare("SELECT COUNT(*) FROM enquiries WHERE {$where}")->execute($params) ? 0 : 0;
    $cnt   = $db->prepare("SELECT COUNT(*) FROM enquiries WHERE {$where}");
    $cnt->execute($params);
    $total = (int)$cnt->fetchColumn();                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          

    respond(['enquiries' => $rows, 'total' => $total]);
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    foreach (['name','email','message'] as $f) {
        if (empty($input[$f])) error("Field '{$f}' is required");
    }
    if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) error('Invalid email');

    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? null;
    $db->prepare(
        'INSERT INTO enquiries (name,email,phone,subject,message,ip_address) VALUES (?,?,?,?,?,?)'
    )->execute([
        htmlspecialchars($input['name']),
        $input['email'],
        $input['phone']   ?? null,
        $input['subject'] ?? null,
        htmlspecialchars($input['message']),
        $ip,
    ]);
    respond(['message' => 'Enquiry submitted successfully'], 201);
}

if ($method === 'PUT') {
    requireAdmin();
    $id     = (int)($_GET['id'] ?? 0); if (!$id) error('ID required');
    $input  = json_decode(file_get_contents('php://input'), true);
    $status = $input['status'] ?? '';
    if (!in_array($status, ['new','resolved','spam'])) error('Invalid status');
    $db->prepare('UPDATE enquiries SET status=? WHERE id=?')->execute([$status, $id]);
    respond(['message' => 'Enquiry updated']);
}

if ($method === 'DELETE') {
    requireAdmin();
    $id = (int)($_GET['id'] ?? 0); if (!$id) error('ID required');
    $db->prepare('DELETE FROM enquiries WHERE id=?')->execute([$id]);
    respond(['message' => 'Enquiry deleted']);
}

methodNotAllowed();






// require_once '../../config/cors.php';
// require_once '../../config/database.php';
// require_once '../../helpers/response.php';
// require_once '../../middleware/auth.php';

// use PHPMailer\PHPMailer\PHPMailer;
// use PHPMailer\PHPMailer\Exception;

// require_once '../../vendor/autoload.php'; // If using composer
// // If manual install: require PHPMailer files manually

// $db     = (new Database())->connect();
// $method = $_SERVER['REQUEST_METHOD'];

// if ($method === 'GET') {
//     requireAdmin();
//     $status = $_GET['status'] ?? null;
//     $page   = max(1, (int)($_GET['page']  ?? 1));
//     $limit  = min(50,  (int)($_GET['limit'] ?? 20));
//     $offset = ($page - 1) * $limit;

//     $where  = '1=1'; $params = [];
//     if ($status) { $where .= ' AND status=?'; $params[] = $status; }

//     $stmt = $db->prepare("SELECT * FROM enquiries WHERE {$where} ORDER BY created_at DESC LIMIT ? OFFSET ?");
//     $stmt->execute([...$params, $limit, $offset]);
//     $rows = $stmt->fetchAll();

//     $cnt   = $db->prepare("SELECT COUNT(*) FROM enquiries WHERE {$where}");
//     $cnt->execute($params);
//     $total = (int)$cnt->fetchColumn();

//     respond(['enquiries' => $rows, 'total' => $total]);
// }

// if ($method === 'POST') {

//     $input = json_decode(file_get_contents('php://input'), true);

//     foreach (['name','email','message'] as $f) {
//         if (empty($input[$f])) error("Field '{$f}' is required");
//     }

//     if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) error('Invalid email');

//     $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? null;

//     // 1️⃣ Save to database first
//     $db->prepare(
//         'INSERT INTO enquiries (name,email,phone,subject,message,ip_address) VALUES (?,?,?,?,?,?)'
//     )->execute([
//         htmlspecialchars($input['name']),
//         $input['email'],
//         $input['phone']   ?? null,
//         $input['subject'] ?? null,
//         htmlspecialchars($input['message']),
//         $ip,
//     ]);

//     // 2️⃣ Send email using Hostinger SMTP
//     try {

//         $mail = new PHPMailer(true);

//         $mail->isSMTP();
//         $mail->Host       = 'smtp.hostinger.com';
//         $mail->SMTPAuth   = true;
//         $mail->Username   = 'care@elitebandhan.com'; 
//         $mail->Password   = 'YOUR_EMAIL_PASSWORD'; // 🔥 Replace this
//         $mail->SMTPSecure = 'tls';
//         $mail->Port       = 587;

//         $mail->setFrom('care@elitebandhan.com', 'Elite Bandhan');
//         $mail->addAddress('harsh.elitebandhan@gmail.com');
//         $mail->addReplyTo($input['email'], $input['name']);

//         $mail->Subject = "New Enquiry From " . $input['name'];

//         $mail->Body = "
// New Enquiry Received

// Name: {$input['name']}
// Email: {$input['email']}
// Phone: {$input['phone']}
// Subject: {$input['subject']}
// Message:
// {$input['message']}

// IP Address: {$ip}
// ";

//         $mail->send();

//     } catch (Exception $e) {
//         error_log("Mailer Error: " . $mail->ErrorInfo);
//         // Do NOT stop execution
//     }

//     respond(['message' => 'Enquiry submitted successfully'], 201);
// }

// if ($method === 'PUT') {
//     requireAdmin();
//     $id     = (int)($_GET['id'] ?? 0); if (!$id) error('ID required');
//     $input  = json_decode(file_get_contents('php://input'), true);
//     $status = $input['status'] ?? '';
//     if (!in_array($status, ['new','resolved','spam'])) error('Invalid status');
//     $db->prepare('UPDATE enquiries SET status=? WHERE id=?')->execute([$status, $id]);
//     respond(['message' => 'Enquiry updated']);
// }

// if ($method === 'DELETE') {
//     requireAdmin();
//     $id = (int)($_GET['id'] ?? 0); if (!$id) error('ID required');
//     $db->prepare('DELETE FROM enquiries WHERE id=?')->execute([$id]);
//     respond(['message' => 'Enquiry deleted']);
// }

// methodNotAllowed();