<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

$metodo = $_SERVER['REQUEST_METHOD'] ?? '';

if ($metodo === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once "conexion.php";

try {
    // CONSULTAR CATEGORÍAS
    if ($metodo === "GET") {
        $sql = "SELECT id_categoria, tipo, nombre FROM categoria ORDER BY id_categoria ASC";
        $consulta = $conexion->prepare($sql);
        $consulta->execute();
        $categorias = $consulta->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode($categorias);
    }

    // MÉTODOS POST (REGISTRAR O ELIMINAR)
    elseif ($metodo === "POST") {
        $datos = json_decode(file_get_contents("php://input"), true);

        if (!is_array($datos)) {
            http_response_code(400);
            echo json_encode(["error" => "JSON inválido"]);
            exit;
        }

        // CASO 1: ELIMINAR CATEGORÍA (?accion=eliminar)
        if (isset($_GET['accion']) && $_GET['accion'] === 'eliminar') {
            $idCategoria = $datos["id_categoria"] ?? null;

            if (empty($idCategoria)) {
                http_response_code(400);
                echo json_encode([
                    "error" => "ID de la categoría requerido para eliminar"
                ]);
                exit;
            }

            $sql = "DELETE FROM categoria WHERE id_categoria = ?";
            $stmt = $conexion->prepare($sql);
            $stmt->execute([$idCategoria]);

            if ($stmt->rowCount() > 0) {
                http_response_code(200);
                echo json_encode([
                    "ok" => true,
                    "exito" => "Categoría eliminada correctamente."
                ]);
            } else {
                http_response_code(404);
                echo json_encode([
                    "ok" => false,
                    "error" => "No se encontró ninguna categoría con ese ID"
                ]);
            }

            exit;
        }

        // CASO 2: REGISTRAR CATEGORÍA
        $nombre = trim($datos["nombre"] ?? "");
        $tipo   = trim($datos["tipo"] ?? "");

        if ($nombre === "" || $tipo === "") {
            http_response_code(400);
            echo json_encode([
                "error" => "Datos de la categoría incompletos para registrar (requiere nombre y tipo)"
            ]);
            exit;
        }

        if (!empty($datos["id_categoria"])) {
            $sql = "INSERT INTO categoria (id_categoria, tipo, nombre) VALUES (:id, :tipo, :nombre)";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([
                ":id"     => intval($datos["id_categoria"]),
                ":tipo"   => $tipo,
                ":nombre" => $nombre
            ]);
            $nuevoId = intval($datos["id_categoria"]);
        } else {
            $sql = "INSERT INTO categoria (tipo, nombre) VALUES (:tipo, :nombre)";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([
                ":tipo"   => $tipo,
                ":nombre" => $nombre
            ]);
            $nuevoId = (int) $conexion->lastInsertId();
        }

        http_response_code(201);
        echo json_encode([
            "ok" => true,
            "id_categoria" => $nuevoId,
            "mensaje" => "Categoría registrada correctamente"
        ]);
    }

    // ACTUALIZAR CATEGORÍA
    elseif ($metodo === "PUT") {
        $datos = json_decode(file_get_contents("php://input"), true);

        $idCategoria = $datos["id_categoria"] ?? null;
        $tipo        = trim($datos["tipo"] ?? "");
        $nombre      = trim($datos["nombre"] ?? "");

        if (!is_array($datos) || empty($idCategoria) || $tipo === "" || $nombre === "") {
            http_response_code(400);
            echo json_encode([
                "error" => "Datos de la categoría incompletos"
            ]);
            exit;
        }

        $sql = "UPDATE categoria
                SET tipo = :tipo,
                    nombre = :nombre
                WHERE id_categoria = :id";

        $consulta = $conexion->prepare($sql);
        $consulta->execute([
            ":id"     => intval($idCategoria),
            ":tipo"   => $tipo,
            ":nombre" => $nombre
        ]);

        if ($consulta->rowCount() > 0) {
            http_response_code(200);
            echo json_encode([
                "ok" => true,
                "mensaje" => "Categoría actualizada correctamente"
            ]);
        } else {
            http_response_code(200);
            echo json_encode([
                "ok" => true,
                "mensaje" => "No se modificó ningún registro. Verifique el ID o que los datos sean distintos a los actuales."
            ]);
        }
    }

    // CUALQUIER OTRO MÉTODO NO SOPORTADO
    else {
        http_response_code(405);
        echo json_encode([
            "error" => "Método HTTP no permitido"
        ]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "error" => "No fue posible procesar la solicitud: " . $e->getMessage()
    ]);
}