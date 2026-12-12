<?php
header("Content-Type: application/json; charset=utf-8");
require_once "conexion.php";

$metodo = $_SERVER["REQUEST_METHOD"];

try {

    // ===================== GET =====================
    if ($metodo === "GET") {

        if (isset($_GET["id_carrito"]) && isset($_GET["id_producto"])) {
            $sql = "SELECT dc.id_carrito, dc.id_producto, dc.cantidad,
                    p.nombre AS nombre_producto, p.precio,
                    (dc.cantidad * p.precio) AS subtotal
                    FROM detalle_carrito dc
                    LEFT JOIN productos p ON dc.id_producto = p.id_producto
                    WHERE dc.id_carrito = :id_carrito AND dc.id_producto = :id_producto";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([
                ":id_carrito"  => $_GET["id_carrito"],
                ":id_producto" => $_GET["id_producto"]
            ]);
            $resultado = $consulta->fetch(PDO::FETCH_ASSOC);

            if (!$resultado) {
                http_response_code(404);
                echo json_encode(["error" => "No se encontró el producto en ese carrito"]);
                exit;
            }

        } elseif (isset($_GET["id_carrito"])) {
            $sql = "SELECT dc.id_carrito, dc.id_producto, dc.cantidad,
                    p.nombre AS nombre_producto, p.precio,
                    (dc.cantidad * p.precio) AS subtotal
                    FROM detalle_carrito dc
                    LEFT JOIN productos p ON dc.id_producto = p.id_producto
                    WHERE dc.id_carrito = :id_carrito";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([":id_carrito" => $_GET["id_carrito"]]);
            $resultado = $consulta->fetchAll(PDO::FETCH_ASSOC);

        } else {
            $sql = "SELECT dc.id_carrito, dc.id_producto, dc.cantidad,
                    p.nombre AS nombre_producto, p.precio,
                    (dc.cantidad * p.precio) AS subtotal
                    FROM detalle_carrito dc
                    LEFT JOIN productos p ON dc.id_producto = p.id_producto";
            $consulta = $conexion->prepare($sql);
            $consulta->execute();
            $resultado = $consulta->fetchAll(PDO::FETCH_ASSOC);
        }

        echo json_encode($resultado);
    }

    // ===================== POST =====================
    elseif ($metodo === "POST") {

        $datos = json_decode(file_get_contents("php://input"), true);

        if (
            !is_array($datos) ||
            empty($datos["id_carrito"]) ||
            empty($datos["id_producto"]) ||
            !isset($datos["cantidad"]) ||
            $datos["cantidad"] <= 0
        ) {
            http_response_code(400);
            echo json_encode(["error" => "Faltan datos obligatorios o cantidad inválida (id_carrito, id_producto, cantidad)"]);
            exit;
        }

        // Si el producto ya existe en ese carrito, suma la cantidad en lugar de fallar
        $verificar = $conexion->prepare(
            "SELECT cantidad FROM detalle_carrito WHERE id_carrito = :id_carrito AND id_producto = :id_producto"
        );
        $verificar->execute([
            ":id_carrito"  => $datos["id_carrito"],
            ":id_producto" => $datos["id_producto"]
        ]);
        $existente = $verificar->fetch(PDO::FETCH_ASSOC);

        if ($existente) {
            $nuevaCantidad = $existente["cantidad"] + $datos["cantidad"];
            $sql = "UPDATE detalle_carrito 
                    SET cantidad = :cantidad 
                    WHERE id_carrito = :id_carrito AND id_producto = :id_producto";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([
                ":cantidad"    => $nuevaCantidad,
                ":id_carrito"  => $datos["id_carrito"],
                ":id_producto" => $datos["id_producto"]
            ]);

            echo json_encode([
                "mensaje"  => "Cantidad actualizada en el carrito",
                "cantidad" => $nuevaCantidad
            ]);
        } else {
            $sql = "INSERT INTO detalle_carrito (id_carrito, id_producto, cantidad)
                    VALUES (:id_carrito, :id_producto, :cantidad)";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([
                ":id_carrito"  => $datos["id_carrito"],
                ":id_producto" => $datos["id_producto"],
                ":cantidad"    => $datos["cantidad"]
            ]);

            http_response_code(201);
            echo json_encode(["mensaje" => "Producto agregado al carrito correctamente"]);
        }
    }

    // ===================== PUT =====================
    elseif ($metodo === "PUT") {

        $datos = json_decode(file_get_contents("php://input"), true);
        $id_carrito  = $_GET["id_carrito"]  ?? ($datos["id_carrito"]  ?? null);
        $id_producto = $_GET["id_producto"] ?? ($datos["id_producto"] ?? null);

        if (
            empty($id_carrito) ||
            empty($id_producto) ||
            !is_array($datos) ||
            !isset($datos["cantidad"]) ||
            $datos["cantidad"] <= 0
        ) {
            http_response_code(400);
            echo json_encode(["error" => "Debe proporcionar id_carrito, id_producto y una cantidad válida (> 0)"]);
            exit;
        }

        $sql = "UPDATE detalle_carrito 
                SET cantidad = :cantidad 
                WHERE id_carrito = :id_carrito AND id_producto = :id_producto";
        $consulta = $conexion->prepare($sql);
        $consulta->execute([
            ":cantidad"    => $datos["cantidad"],
            ":id_carrito"  => $id_carrito,
            ":id_producto" => $id_producto
        ]);

        $existe = $conexion->prepare(
            "SELECT 1 FROM detalle_carrito WHERE id_carrito = :id_carrito AND id_producto = :id_producto"
        );
        $existe->execute([
            ":id_carrito"  => $id_carrito,
            ":id_producto" => $id_producto
        ]);

        if ($existe->fetchColumn()) {
            echo json_encode(["mensaje" => "Cantidad actualizada correctamente"]);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "No se encontró el producto en ese carrito"]);
        }
    }

    // ===================== DELETE =====================
    elseif ($metodo === "DELETE") {

        $id_carrito  = $_GET["id_carrito"]  ?? null;
        $id_producto = $_GET["id_producto"] ?? null;

        if (empty($id_carrito)) {
            http_response_code(400);
            echo json_encode(["error" => "Debe proporcionar al menos el id_carrito"]);
            exit;
        }

        if (!empty($id_producto)) {
            // Elimina un producto específico del carrito
            $sql = "DELETE FROM detalle_carrito WHERE id_carrito = :id_carrito AND id_producto = :id_producto";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([
                ":id_carrito"  => $id_carrito,
                ":id_producto" => $id_producto
            ]);
        } else {
            // Vacía todos los productos de ese carrito
            $sql = "DELETE FROM detalle_carrito WHERE id_carrito = :id_carrito";
            $consulta = $conexion->prepare($sql);
            $consulta->execute([":id_carrito" => $id_carrito]);
        }

        if ($consulta->rowCount() > 0) {
            echo json_encode(["mensaje" => "Detalle de carrito eliminado correctamente"]);
        } else {
            http_response_code(404);
            echo json_encode(["error" => "No se encontraron registros para eliminar"]);
        }
    }

    else {
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
    }

} catch (PDOException $e) {
    if ($e->getCode() === "23000") {
        http_response_code(409);
        echo json_encode([
            "error" => "El id_carrito o el id_producto no existen en la base de datos"
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            "error"   => "Error en la base de datos",
            "detalle" => $e->getMessage()
        ]);
    }
}
?>
