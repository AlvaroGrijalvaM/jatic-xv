<?php
    $host = "82.197.82.133";
    $user = "u670852162_jatic_admin";
    $password = "2oz0ZrnSk#T";
    $database = "u670852162_jatic_xv";
    
    try {
        $conn = new PDO("mysql:host=$host;dbname=$database;charset=utf8", $user, $password);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(["error" => "Error de conexión: " . $e->getMessage()]);
        exit;
    }
?>
