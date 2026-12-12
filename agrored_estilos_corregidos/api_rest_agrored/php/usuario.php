<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Atender la solicitud de comprobación CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once "Conexion.php";
require_once __DIR__ . "/codigo_verificacion.php";

$metodo = $_SERVER["REQUEST_METHOD"];

try {

    if ($metodo === "GET") {

        if (isset($_GET["id_usuario"])) {
            $sql = "SELECT * FROM usuario WHERE id_usuario = :id";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([":id" => $_GET["id_usuario"]]);
            $resultado = $consulta->fetch(PDO::FETCH_ASSOC);
        } else {
            $sql = "SELECT u.id_usuario, u.P_nombre, u.P_apellido, u.correo, u.celular, u.rol, p.id_producto, p.nombre AS producto
                    FROM usuario u
                    LEFT JOIN productos p ON u.id_usuario = p.id_usuario";
            $consulta = $conexion->prepare($sql);
            $consulta->execute();
            $resultado = $consulta->fetchAll(PDO::FETCH_ASSOC);
        }

        echo json_encode($resultado);
    }

    elseif ($metodo === "POST") {

        $datos = json_decode(file_get_contents("php://input"), true);

        if (
            !is_array($datos) ||
            empty($datos["P_nombre"]) ||
            empty($datos["P_apellido"]) ||
            empty($datos["correo"]) ||
            empty($datos["contrasena"]) ||
            empty($datos["codigo_verificacion"]) ||
            empty($datos["token_verificacion"])
        ) {
            http_response_code(400);
            echo json_encode(["error" => "Faltan datos obligatorios o el código de verificación"]);
            exit;
        }

        // Validar token firmado y código ingresado
        $claveSecreta = "agrored_clave_secreta_cambiala_2026";
        $partesToken = explode(".", (string) $datos["token_verificacion"]);

        if (count($partesToken) !== 2) {
            http_response_code(400);
            echo json_encode(["error" => "Token de verificación inválido"]);
            exit;
        }

        [$payloadB64, $firmaRecibida] = $partesToken;
        $firmaEsperada = hash_hmac("sha256", $payloadB64, $claveSecreta);

        if (!hash_equals($firmaEsperada, $firmaRecibida)) {
            http_response_code(400);
            echo json_encode(["error" => "La firma de verificación no es válida"]);
            exit;
        }

        $payload = json_decode(base64_decode($payloadB64), true);
        $codigoIngresado = strtoupper(trim((string) $datos["codigo_verificacion"]));
        $correoFormulario = strtolower(trim((string) $datos["correo"]));

        if (
            !is_array($payload) ||
            empty($payload["expira"]) ||
            time() > (int) $payload["expira"]
        ) {
            http_response_code(400);
            echo json_encode(["error" => "El código de verificación ha expirado. Solicita uno nuevo"]);
            exit;
        }

        if (
            ($payload["correo"] ?? "") !== $correoFormulario ||
            ($payload["codigo"] ?? "") !== $codigoIngresado
        ) {
            http_response_code(400);
            echo json_encode(["error" => "El código de verificación es incorrecto"]);
            exit;
        }

        $sql = "INSERT INTO usuario 
                (P_nombre, S_nombre, P_apellido, S_apellido, correo, celular, contrasena, tip_documento, numero_documento, rol, direccion, departamento, municipio, codigo_postal)
                VALUES 
                (:P_nombre, :S_nombre, :P_apellido, :S_apellido, :correo, :celular, :contrasena, :tip_documento, :numero_documento, :rol, :direccion, :departamento, :municipio, :codigo_postal)";

        $consulta = $conexion->prepare($sql);

        $consulta->execute([
            ":P_nombre"         => $datos["P_nombre"],
            ":S_nombre"         => $datos["S_nombre"] ?? null,
            ":P_apellido"       => $datos["P_apellido"],
            ":S_apellido"       => $datos["S_apellido"] ?? null,
            ":correo"           => $datos["correo"],
            ":celular"          => $datos["celular"] ?? null,
            ":contrasena"       => password_hash($datos["contrasena"], PASSWORD_BCRYPT),
            ":tip_documento"    => $datos["tip_documento"] ?? null,
            ":numero_documento" => $datos["numero_documento"] ?? null,
            ":rol"              => $datos["rol"] ?? "cliente",
            ":direccion"        => $datos["direccion"] ?? null,
            ":departamento"     => $datos["departamento"] ?? null,
            ":municipio"        => $datos["municipio"] ?? null,
            ":codigo_postal"    => $datos["codigo_postal"] ?? null
        ]);

        http_response_code(201);
        echo json_encode([
            "mensaje" => "Usuario registrado correctamente",
            "id_usuario" => $conexion->lastInsertId()
        ]);
    }

    elseif ($metodo === "DELETE") {

        $id = $_GET["id_usuario"] ?? null;

        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Debe proporcionar el id_usuario"]);
            exit;
        }

        $sql = "DELETE FROM usuario WHERE id_usuario = :id";
        $consulta = $conexion->prepare($sql);
        $consulta->execute([":id" => $id]);

        if ($consulta->rowCount() > 0) {
            echo json_encode(["mensaje" => "Usuario eliminado correctamente"]);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "No se encontró el usuario"]);
        }
    }

    else {
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "Error en la base de datos",
        "detalle" => $e->getMessage()
    ]);
}
?>