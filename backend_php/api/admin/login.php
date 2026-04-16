<?php
require_once '../config.php';

setCORSHeaders();

$input = getJSONInput();

// Validate password
if (empty($input) || $input !== ADMIN_PASSWORD) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid password'
    ]);
    exit;
}

// Return token
http_response_code(200);
echo json_encode([
    'success' => true,
    'token' => ADMIN_TOKEN,
    'message' => 'Login successful'
]);
?>
