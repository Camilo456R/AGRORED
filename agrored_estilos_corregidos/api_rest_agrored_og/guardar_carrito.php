<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Cambia $port a "3308" si tu MariaDB/MySQL en XAMPP corre en el puerto 3308
$host = "localhost";
$port = "3306";
$db   = "agrored_normalizado";
$user = "root";
$pass = "";

$tasaConversion = 4200.0;
$estadosPermitidos = ["activo", "pendiente", "comprado", "cancelado"];
$monedasPermitidas = ["USD", "COP"];

try {
    $dsn = "mysql:host=$host;port=$port;dbname=$db;charset=utf8mb4";
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);

    $rawInput = file_get_contents("php://input");
    $input = $rawInput ? json_decode($rawInput, true) : [];

    if ($rawInput && !is_array($input)) {
        http_response_code(400);
        echo json_encode(["ok" => false, "mensaje" => "JSON inválido"]);
        exit;
    }

    switch ($method) {
        case 'GET':
            $idCarrito = intval($_GET['id_carrito'] ?? 0);

            if ($idCarrito > 0) {
                $stmtCarrito = $pdo->prepare("SELECT * FROM carrito WHERE id_carrito = :id_carrito");
                $stmtCarrito->execute([":id_carrito" => $idCarrito]);
                $carrito = $stmtCarrito->fetch(PDO::FETCH_ASSOC);

                if (!$carrito) {
                    http_response_code(404);
                    echo json_encode(["ok" => false, "mensaje" => "Carrito $idCarrito no encontrado"]);
                    exit;
                }

                $monedaCarrito = strtoupper(trim($carrito["moneda"] ?? "COP"));
                if (!in_array($monedaCarrito, $monedasPermitidas, true)) {
                    $monedaCarrito = "COP";
                }

                $stmtItems = $pdo->prepare("
                    SELECT
                        dc.id_carrito,
                        dc.id_producto,
                        p.nombre,
                        p.precio AS precio_base_cop,
                        dc.cantidad,
                        CASE
                            WHEN :moneda = 'USD' THEN ROUND(p.precio / :tasa, 2)
                            ELSE ROUND(p.precio, 2)
                        END AS precio_unitario,
                        CASE
                            WHEN :moneda = 'USD' THEN ROUND((dc.cantidad * p.precio) / :tasa, 2)
                            ELSE ROUND(dc.cantidad * p.precio, 2)
                        END AS subtotal
                    FROM detalle_carrito dc
                    INNER JOIN productos p ON dc.id_producto = p.id_producto
                    WHERE dc.id_carrito = :id_carrito
                    ORDER BY dc.id_producto ASC
                ");
                $stmtItems->execute([
                    ":id_carrito" => $idCarrito,
                    ":moneda"     => $monedaCarrito,
                    ":tasa"       => $tasaConversion
                ]);
                $items = $stmtItems->fetchAll(PDO::FETCH_ASSOC);

                $totalProductos = array_reduce($items, function ($acc, $row) {
                    return $acc + floatval($row["subtotal"]);
                }, 0.0);

                $envio = count($items) > 0 ? ($monedaCarrito === "USD" ? 2.50 : 10500.00) : 0.00;
                $impuesto = round($totalProductos * 0.10, 2);
                $totalAPagar = round($totalProductos + $envio + $impuesto, 2);

                echo json_encode([
                    "ok" => true,
                    "carrito" => $carrito,
                    "moneda" => $monedaCarrito,
                    "items" => $items,
                    "total_productos" => round($totalProductos, 2),
                    "envio" => round($envio, 2),
                    "impuesto" => $impuesto,
                    "total_a_pagar" => $totalAPagar
                ]);
            } else {
                // Concordante con la vista resumida (una fila por carrito, sin columna id_producto)
                $stmt = $pdo->query("SELECT * FROM vista_carritos_detalle ORDER BY carrito DESC");
                echo json_encode([
                    "ok" => true,
                    "detalle_carritos" => $stmt->fetchAll(PDO::FETCH_ASSOC)
                ]);
            }
            break;

        case 'POST':
            $idUsuario = intval($input["id_usuario"] ?? 0);
            $estado    = strtolower(trim($input["estado"] ?? "activo"));
            $moneda    = strtoupper(trim($input["moneda"] ?? "COP"));
            $items     = $input["items"] ?? [];

            if (!in_array($moneda, $monedasPermitidas, true)) {
                http_response_code(400);
                echo json_encode(["ok" => false, "mensaje" => "Moneda inválida. Usa USD o COP"]);
                exit;
            }

            if (!in_array($estado, $estadosPermitidos, true)) {
                http_response_code(400);
                echo json_encode([
                    "ok" => false,
                    "mensaje" => "Estado inválido. Usa: activo, pendiente, comprado o cancelado"
                ]);
                exit;
            }

            if ($idUsuario <= 0 || empty($items)) {
                http_response_code(400);
                echo json_encode(["ok" => false, "mensaje" => "Debes enviar id_usuario válido y al menos 1 producto"]);
                exit;
            }

            $checkUser = $pdo->prepare("SELECT id_usuario FROM usuario WHERE id_usuario = :id_usuario");
            $checkUser->execute([":id_usuario" => $idUsuario]);
            if (!$checkUser->fetch()) {
                http_response_code(404);
                echo json_encode(["ok" => false, "mensaje" => "El id_usuario $idUsuario no existe en usuario"]);
                exit;
            }

            $pdo->beginTransaction();

            $fechaCreacion = date("Y-m-d H:i:s");
            $stmtCarrito = $pdo->prepare(
                "INSERT INTO carrito (id_usuario, fecha_creacion, estado, moneda) VALUES (:id_usuario, :fecha_creacion, :estado, :moneda)"
            );
            $stmtCarrito->execute([
                ":id_usuario"     => $idUsuario,
                ":fecha_creacion" => $fechaCreacion,
                ":estado"         => $estado,
                ":moneda"         => $moneda
            ]);

            $idCarrito = (int) $pdo->lastInsertId();

            $checkProd = $pdo->prepare("SELECT id_producto FROM productos WHERE id_producto = :id_producto");
            $stmtDetalle = $pdo->prepare(
                "INSERT INTO detalle_carrito (id_carrito, id_producto, cantidad) VALUES (:id_carrito, :id_producto, :cantidad)"
            );

            foreach ($items as $item) {
                $idProducto = intval($item["id_producto"] ?? 0);
                $cantidad   = intval($item["cantidad"] ?? 0);

                if ($idProducto <= 0 || $cantidad <= 0) {
                    throw new Exception("Cada item debe tener id_producto y cantidad mayores a 0");
                }

                $checkProd->execute([":id_producto" => $idProducto]);
                if (!$checkProd->fetch()) {
                    throw new Exception("El id_producto $idProducto no existe en productos");
                }

                $stmtDetalle->execute([
                    ":id_carrito"  => $idCarrito,
                    ":id_producto" => $idProducto,
                    ":cantidad"    => $cantidad
                ]);
            }

            $pdo->commit();

            http_response_code(200);
            echo json_encode([
                "ok" => true,
                "mensaje" => "Carrito guardado en agrored_normalizado",
                "id_carrito" => $idCarrito,
                "estado" => $estado,
                "moneda" => $moneda
            ]);
            break;

        case 'PUT':
            $idCarrito  = intval($input["id_carrito"] ?? 0);
            $idProducto = intval($input["id_producto"] ?? 0);
            $cantidad   = isset($input["cantidad"]) ? intval($input["cantidad"]) : null;
            $estado     = isset($input["estado"]) ? strtolower(trim($input["estado"])) : null;
            $moneda     = isset($input["moneda"]) ? strtoupper(trim($input["moneda"])) : null;

            if ($idCarrito <= 0) {
                http_response_code(400);
                echo json_encode(["ok" => false, "mensaje" => "Debes enviar id_carrito válido"]);
                exit;
            }

            if ($estado !== null && $estado !== "" && !in_array($estado, $estadosPermitidos, true)) {
                http_response_code(400);
                echo json_encode([
                    "ok" => false,
                    "mensaje" => "Estado inválido. Usa: activo, pendiente, comprado o cancelado"
                ]);
                exit;
            }

            if ($moneda !== null && $moneda !== "" && !in_array($moneda, $monedasPermitidas, true)) {
                http_response_code(400);
                echo json_encode(["ok" => false, "mensaje" => "Moneda inválida. Usa USD o COP"]);
                exit;
            }

            $actualizado = false;

            if ($estado !== null && $estado !== "") {
                $stmtEstado = $pdo->prepare("UPDATE carrito SET estado = :estado WHERE id_carrito = :id_carrito");
                $stmtEstado->execute([
                    ":estado"     => $estado,
                    ":id_carrito" => $idCarrito
                ]);
                if ($stmtEstado->rowCount() > 0) {
                    $actualizado = true;
                }
            }

            if ($moneda !== null && $moneda !== "") {
                $stmtMoneda = $pdo->prepare("UPDATE carrito SET moneda = :moneda WHERE id_carrito = :id_carrito");
                $stmtMoneda->execute([
                    ":moneda"     => $moneda,
                    ":id_carrito" => $idCarrito
                ]);
                if ($stmtMoneda->rowCount() > 0) {
                    $actualizado = true;
                }
            }

            if ($idProducto > 0 && $cantidad !== null) {
                if ($cantidad <= 0) {
                    http_response_code(400);
                    echo json_encode(["ok" => false, "mensaje" => "La cantidad debe ser mayor a 0"]);
                    exit;
                }

                $stmtCant = $pdo->prepare("
                    UPDATE detalle_carrito
                    SET cantidad = :cantidad
                    WHERE id_carrito = :id_carrito AND id_producto = :id_producto
                ");
                $stmtCant->execute([
                    ":cantidad"    => $cantidad,
                    ":id_carrito"  => $idCarrito,
                    ":id_producto" => $idProducto
                ]);
                if ($stmtCant->rowCount() > 0) {
                    $actualizado = true;
                }
            }

            echo json_encode([
                "ok" => true,
                "mensaje" => $actualizado ? "Carrito actualizado correctamente" : "Sin cambios (verifica IDs o valores)"
            ]);
            break;

        case 'DELETE':
            $idCarrito  = intval($_GET["id_carrito"] ?? ($input["id_carrito"] ?? 0));
            $idProducto = intval($_GET["id_producto"] ?? ($input["id_producto"] ?? 0));

            if ($idCarrito <= 0) {
                http_response_code(400);
                echo json_encode(["ok" => false, "mensaje" => "Debes enviar id_carrito válido"]);
                exit;
            }

            $pdo->beginTransaction();

            if ($idProducto > 0) {
                $stmt = $pdo->prepare("
                    DELETE FROM detalle_carrito
                    WHERE id_carrito = :id_carrito AND id_producto = :id_producto
                ");
                $stmt->execute([
                    ":id_carrito"  => $idCarrito,
                    ":id_producto" => $idProducto
                ]);
                $eliminados = $stmt->rowCount();
                $pdo->commit();

                echo json_encode([
                    "ok" => true,
                    "mensaje" => "Producto eliminado del detalle_carrito",
                    "filas_afectadas" => $eliminados
                ]);
            } else {
                $stmtDet = $pdo->prepare("DELETE FROM detalle_carrito WHERE id_carrito = :id_carrito");
                $stmtDet->execute([":id_carrito" => $idCarrito]);

                $stmtCar = $pdo->prepare("DELETE FROM carrito WHERE id_carrito = :id_carrito");
                $stmtCar->execute([":id_carrito" => $idCarrito]);

                $pdo->commit();

                echo json_encode([
                    "ok" => true,
                    "mensaje" => "Carrito y sus detalles eliminados",
                    "carritos_eliminados" => $stmtCar->rowCount()
                ]);
            }
            break;

        default:
            http_response_code(405);
            echo json_encode(["ok" => false, "mensaje" => "Método no permitido"]);
            break;
    }
} catch (Exception $e) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    http_response_code(500);
    echo json_encode([
        "ok" => false,
        "mensaje" => "Error en el servidor o base de datos: " . $e->getMessage()
    ]);
}