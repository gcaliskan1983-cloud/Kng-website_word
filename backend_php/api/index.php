<?php
require_once 'config.php';

setCORSHeaders();

http_response_code(200);
echo json_encode(['message' => 'Hello World']);
?>
