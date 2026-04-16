<?php
require_once 'config.php';

setCORSHeaders();

$pdo = getDBConnection();
$input = getJSONInput();

// Validate input
if (empty($input['name']) || empty($input['email']) || empty($input['message'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Name, email, and message are required']);
    exit;
}

// Validate email
if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address']);
    exit;
}

try {
    $inquiryId = generateUUID();
    $stmt = $pdo->prepare("
        INSERT INTO contact_inquiries 
        (inquiry_id, name, email, phone, company, service, message, status, ip_address, user_agent, created_at)
        VALUES 
        (?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, NOW())
    ");
    
    $stmt->execute([
        $inquiryId,
        $input['name'],
        $input['email'],
        $input['phone'] ?? null,
        $input['company'] ?? null,
        $input['service'] ?? null,
        $input['message'],
        $_SERVER['REMOTE_ADDR'],
        $_SERVER['HTTP_USER_AGENT'] ?? ''
    ]);
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you for contacting us. We\'ll get back to you soon.',
        'inquiry_id' => $inquiryId
    ]);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save inquiry']);
}
?>
