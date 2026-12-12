<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Método no permitido"]);
    exit;
}

require_once __DIR__ . "/codigo_verificacion.php";

// Usa la misma clave secreta en enviar_codigo.php y usuario.php
define("CLAVE_VERIFICACION", "agrored_clave_secreta_cambiala_2026");

$datos = json_decode(file_get_contents("php://input"), true);

if (
    !is_array($datos) ||
    empty($datos["P_nombre"]) ||
    empty($datos["P_apellido"]) ||
    empty($datos["correo"]) ||
    empty($datos["contrasena"])
) {
    http_response_code(400);
    echo json_encode(["error" => "Faltan datos obligatorios para enviar el código"]);
    exit;
}

$correo = strtolower(trim($datos["correo"]));
$nombre = trim($datos["P_nombre"]);

if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["error" => "El correo electrónico no es válido"]);
    exit;
}

$codigo = generarCodigo();
$envio = enviarCorreoVerificacion($correo, $nombre, $codigo);

if (!$envio["enviado"]) {
    http_response_code(500);
    echo json_encode([
        "error" => "No se pudo enviar el correo de verificación",
        "detalle" => $envio["error"]
    ]);
    exit;
}

// Empaquetamos correo + código + expiración (10 minutos) y firmamos con HMAC
$expira = time() + 600;
$payload = base64_encode(json_encode([
    "correo" => $correo,
    "codigo" => strtoupper($codigo),
    "expira" => $expira
]));
$firma = hash_hmac("sha256", $payload, CLAVE_VERIFICACION);
$tokenVerificacion = $payload . "." . $firma;

echo json_encode([
    "mensaje" => "Código enviado a tu correo",
    "token_verificacion" => $tokenVerificacion
]);