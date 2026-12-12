<?php
header("Content-Type: application/json; charset=utf-8");
require_once "Conexion.php";

$metodo = $_SERVER["REQUEST_METHOD"];

try {

    // ===================== GET =====================
    if ($metodo === "GET") {

        if (isset($_GET["id_carrito"])) {
            $sql = "SELECT * FROM carrito WHERE id_carrito = :id";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([":id" => $_GET["id_carrito"]]);
            $resultado = $consulta->fetch(PDO::FETCH_ASSOC);

            if (!$resultado) {
                http_response_code(404);
                echo json_encode(["error" => "No se encontró el carrito"]);
                exit;
            }

            $sqlDetalle = "SELECT dc.id_producto, p.nombre AS producto, p.precio, dc.cantidad,
                            (p.precio * dc.cantidad) AS subtotal
                        FROM detalle_carrito dc
                        INNER JOIN productos p ON dc.id_producto = p.id_producto
                        WHERE dc.id_carrito = :id";
            $consultaDetalle = $conexion->prepare($sqlDetalle);
            $consultaDetalle->execute([":id" => $_GET["id_carrito"]]);
            $resultado["productos"] = $consultaDetalle->fetchAll(PDO::FETCH_ASSOC);

        } elseif (isset($_GET["id_usuario"])) {
            $sql = "SELECT * FROM carrito WHERE id_usuario = :id_usuario";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([":id_usuario" => $_GET["id_usuario"]]);
            $resultado = $consulta->fetchAll(PDO::FETCH_ASSOC);

        } else {
            $sql = "SELECT c.id_carrito, c.id_usuario, u.P_nombre, u.P_apellido,
                    c.fecha_creacion, c.estado
                    FROM carrito c
                    LEFT JOIN usuario u ON c.id_usuario = u.id_usuario";
            $consulta = $conexion->prepare($sql);
            $consulta->execute();
            $resultado = $consulta->fetchAll(PDO::FETCH_ASSOC);
        }

        echo json_encode($resultado);
    }

    // ===================== POST =====================
    elseif ($metodo === "POST") {

        $datos = json_decode(file_get_contents("php://input"), true);

        if (!is_array($datos) || empty($datos["id_usuario"])) {
            http_response_code(400);
            echo json_encode(["error" => "Faltan datos obligatorios (id_usuario)"]);
            exit;
        }

        $sql = "INSERT INTO carrito (id_usuario, fecha_creacion, estado)
                VALUES (:id_usuario, :fecha_creacion, :estado)";

        $consulta = $conexion->prepare($sql);
        $consulta->execute([
            ":id_usuario"     => $datos["id_usuario"],
            ":fecha_creacion" => $datos["fecha_creacion"] ?? date("Y-m-d"),
            ":estado"         => $datos["estado"] ?? "activo"
        ]);

        http_response_code(201);
        echo json_encode([
            "mensaje"    => "Carrito creado correctamente",
            "id_carrito" => $conexion->lastInsertId()
        ]);
    }

    // ===================== PUT =====================
    elseif ($metodo === "PUT") {

        $datos = json_decode(file_get_contents("php://input"), true);
        $id = $_GET["id_carrito"] ?? ($datos["id_carrito"] ?? null);

        if (empty($id) || !is_array($datos)) {
            http_response_code(400);
            echo json_encode(["error" => "Debe proporcionar el id_carrito y los datos a actualizar"]);
            exit;
        }

        $campos = [];
        $params = [":id" => $id];
        foreach (["id_usuario", "fecha_creacion", "estado"] as $campo) {
            if (array_key_exists($campo, $datos)) {
                $campos[] = "$campo = :$campo";
                $params[":$campo"] = $datos[$campo];
            }
        }

        if (empty($campos)) {
            http_response_code(400);
            echo json_encode(["error" => "No hay campos para actualizar (id_usuario, fecha_creacion, estado)"]);
            exit;
        }

        $sql = "UPDATE carrito SET " . implode(", ", $campos) . " WHERE id_carrito = :id";
        $consulta = $conexion->prepare($sql);
        $consulta->execute($params);

        $existe = $conexion->prepare("SELECT 1 FROM carrito WHERE id_carrito = :id");
        $existe->execute([":id" => $id]);

        if ($existe->fetchColumn()) {
            echo json_encode(["mensaje" => "Carrito actualizado correctamente"]);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "No se encontró el carrito"]);
        }
    }

    // ===================== DELETE =====================
    elseif ($metodo === "DELETE") {

        $id = $_GET["id_carrito"] ?? null;

        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Debe proporcionar el id_carrito"]);
            exit;
        }

        $sql = "DELETE FROM carrito WHERE id_carrito = :id";
        $consulta = $conexion->prepare($sql);
        $consulta->execute([":id" => $id]);

        if ($consulta->rowCount() > 0) {
            echo json_encode(["mensaje" => "Carrito eliminado correctamente"]);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "No se encontró el carrito"]);
        }
    }

    else {
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
    }

} catch (PDOException $e) {
    if ($e->getCode() === "23000") {
        http_response_code(409);
        echo json_encode(["error" => "El id_usuario no existe en la base de datos"]);
    } else {
        http_response_code(500);
        echo json_encode([
            "error"   => "Error en la base de datos",
            "detalle" => $e->getMessage()
        ]);
    }
}
?>