<?php
require_once 'config.php';

setCORSHeaders();

$pdo = getDBConnection();

try {
    $stmt = $pdo->query("
        SELECT check_id, client_name, timestamp 
        FROM status_checks 
        ORDER BY timestamp DESC 
        LIMIT 100
    ");
    
    $checks = $stmt->fetchAll();
    
    http_response_code(200);
    echo json_encode($checks);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch status checks']);
}
?>
