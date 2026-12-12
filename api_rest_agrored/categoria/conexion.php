<?php
$host = "localhost";
$port = "3306"; // Cambia a "3308" si en tu XAMPP usas el puerto 3308
$dbname = "agrored_normalizado";
$username = "root";
$password = "";

try {
    $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset=utf8mb4";
    $conexion = new PDO($dsn, $username, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "No fue posible conectar con MySQL"
    ]);
    exit;
}