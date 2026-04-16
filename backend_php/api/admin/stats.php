<?php
require_once '../config.php';

setCORSHeaders();

// Verify authentication
if (!verifyAdminToken()) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

$pdo = getDBConnection();

try {
    $stmt = $pdo->query("
        SELECT 
            COUNT(*) as total,
            SUM(CASE WHEN status = 'new' THEN 1 ELSE 0 END) as new,
            SUM(CASE WHEN status = 'read' THEN 1 ELSE 0 END) as `read`,
            SUM(CASE WHEN status = 'responded' THEN 1 ELSE 0 END) as responded
        FROM contact_inquiries
    ");
    
    $stats = $stmt->fetch();
    
    http_response_code(200);
    echo json_encode([
        'total' => (int)$stats['total'],
        'new' => (int)$stats['new'],
        'read' => (int)$stats['read'],
        'responded' => (int)$stats['responded']
    ]);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch stats']);
}
?>
