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

// Get query parameters
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 20;
$status = isset($_GET['status']) ? $_GET['status'] : null;
$search = isset($_GET['search']) ? $_GET['search'] : null;

$offset = ($page - 1) * $limit;

try {
    // Build query
    $where = [];
    $params = [];
    
    if ($status) {
        $where[] = "status = ?";
        $params[] = $status;
    }
    
    if ($search) {
        $where[] = "(name LIKE ? OR email LIKE ? OR company LIKE ?)";
        $searchTerm = "%$search%";
        $params[] = $searchTerm;
        $params[] = $searchTerm;
        $params[] = $searchTerm;
    }
    
    $whereClause = !empty($where) ? "WHERE " . implode(" AND ", $where) : "";
    
    // Get total count
    $countStmt = $pdo->prepare("SELECT COUNT(*) as total FROM contact_inquiries $whereClause");
    $countStmt->execute($params);
    $total = $countStmt->fetch()['total'];
    
    // Get inquiries
    $stmt = $pdo->prepare("
        SELECT 
            id, inquiry_id, name, email, phone, company, service, 
            message, status, created_at, updated_at
        FROM contact_inquiries 
        $whereClause
        ORDER BY created_at DESC
        LIMIT $limit OFFSET $offset
    ");
    $stmt->execute($params);
    $inquiries = $stmt->fetchAll();
    
    http_response_code(200);
    echo json_encode([
        'inquiries' => $inquiries,
        'total' => (int)$total,
        'page' => $page,
        'limit' => $limit,
        'total_pages' => ceil($total / $limit)
    ]);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch inquiries']);
}
?>
