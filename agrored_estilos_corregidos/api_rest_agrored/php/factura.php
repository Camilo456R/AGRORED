<?php
// Los headers CORS van ANTES de cualquier otra cosa
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Atender la solicitud de comprobación CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once "conexion.php";

$metodo = $_SERVER['REQUEST_METHOD'] ?? '';

try {

    // CONSULTAR FACTURAS
    if ($metodo === "GET") {

        $sql = "SELECT id_factura, id_pedido, id_pago, fecha_emision FROM factura";

        $consulta = $conexion->prepare($sql);
        $consulta->execute();
        $facturas = $consulta->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode($facturas);

    }

    // MÉTODOS POST (REGISTRAR O ELIMINAR)
    elseif ($metodo === "POST") {

        $datos = json_decode(
            file_get_contents("php://input"),
            true
        );

        // CASO 1: ELIMINAR FACTURA (Si en la URL mandas ?accion=eliminar)
        if (isset($_GET['accion']) && $_GET['accion'] === 'eliminar') {

            $idFactura = $datos["id_factura"] ?? null;

            if (!is_array($datos) || empty($idFactura)) {
                http_response_code(400);
                echo json_encode([
                    "error" => "ID de la factura requerido para eliminar"
                ]);
                exit;
            }

            $sql = "DELETE FROM factura WHERE id_factura = ?";
            $stmt = $conexion->prepare($sql);
            $stmt->execute([$idFactura]);

            if ($stmt->rowCount() > 0) {
                http_response_code(200);
                echo json_encode([
                    "exito" => "Factura eliminada correctamente."
                ]);
            } else {
                http_response_code(404);
                echo json_encode([
                    "error" => "No se encontró ninguna factura con ese ID"
                ]);
            }

            exit;
        }

        // CASO 2: REGISTRAR FACTURA (Funcionamiento normal)
        // id_factura es AUTO_INCREMENT, por eso no se pide
        if (
            !is_array($datos) ||
            empty($datos["id_pedido"]) ||
            empty($datos["id_pago"]) ||
            empty($datos["fecha_emision"])
        ) {
            http_response_code(400);
            echo json_encode([
                "error" => "Datos de la factura incompletos para registrar"
            ]);
            exit;
        }

        $sql = "INSERT INTO factura
                (id_pedido, id_pago, fecha_emision)
                VALUES (:id_pedido, :id_pago, :fecha_emision)";

        $consulta = $conexion->prepare($sql);

        $consulta->execute([
            ":id_pedido"     => $datos["id_pedido"],
            ":id_pago"       => $datos["id_pago"],
            ":fecha_emision" => $datos["fecha_emision"]
        ]);

        http_response_code(201);
        echo json_encode([
            "mensaje" => "Factura registrada correctamente",
            "id_factura" => $conexion->lastInsertId()
        ]);

    }

    // ACTUALIZAR FACTURA
    elseif ($metodo === "PUT") {

        $datos = json_decode(
            file_get_contents("php://input"),
            true
        );

        $idFactura    = $datos["id_factura"] ?? null;
        $idPedido     = $datos["id_pedido"] ?? null;
        $idPago       = $datos["id_pago"] ?? null;
        $fechaEmision = $datos["fecha_emision"] ?? null;

        if (
            !is_array($datos) ||
            empty($idFactura) ||
            empty($idPedido) ||
            empty($idPago) ||
            empty($fechaEmision)
        ) {
            http_response_code(400);

            echo json_encode([
                "error" => "Datos de la factura incompletos"
            ]);

            exit;
        }

        $sql = "UPDATE factura
                SET id_pedido = :id_pedido,
                    id_pago = :id_pago,
                    fecha_emision = :fecha_emision
                WHERE id_factura = :id";

        $consulta = $conexion->prepare($sql);

        $consulta->execute([
            ":id"            => $idFactura,
            ":id_pedido"     => $idPedido,
            ":id_pago"       => $idPago,
            ":fecha_emision" => $fechaEmision,
        ]);

        if ($consulta->rowCount() > 0) {
            http_response_code(200);

            echo json_encode([
                "mensaje" => "Factura actualizada correctamente"
            ]);
        } else {
            http_response_code(200);

            echo json_encode([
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

    // 23000 = violación de llave foránea o clave duplicada
    if ($e->getCode() == 23000) {
        http_response_code(400);
        echo json_encode([
            "error" => "El pedido o el pago indicado no existe, o el registro está duplicado."
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            "error" => "No fue posible procesar la solicitud: " . $e->getMessage()
        ]);
    }
}

?>