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

// Get inquiry_id from URL
$requestUri = $_SERVER['REQUEST_URI'];
$parts = explode('/', trim($requestUri, '/'));
$inquiryId = end($parts);

// Handle DELETE request
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    try {
        $stmt = $pdo->prepare("DELETE FROM contact_inquiries WHERE inquiry_id = ?");
        $stmt->execute([$inquiryId]);
        
        if ($stmt->rowCount() > 0) {
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Inquiry deleted successfully'
            ]);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Inquiry not found']);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete inquiry']);
    }
    exit;
}

// Handle PATCH request
if ($_SERVER['REQUEST_METHOD'] === 'PATCH') {
    $input = getJSONInput();
    
    if (empty($input['status'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Status is required']);
        exit;
    }
    
    try {
        $stmt = $pdo->prepare("
            UPDATE contact_inquiries 
            SET status = ?, updated_at = NOW()
            WHERE inquiry_id = ?
        ");
        $stmt->execute([$input['status'], $inquiryId]);
        
        if ($stmt->rowCount() > 0) {
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Inquiry updated successfully'
            ]);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Inquiry not found']);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update inquiry']);
    }
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
?>
