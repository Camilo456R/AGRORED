-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 09-12-2026 a las 12:51:05
-- Versión del servidor: 10.11.16-MariaDB
-- Versión de PHP: 8.5.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `agrored_normalizado`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `carrito`
--

CREATE TABLE `carrito` (
  `id_carrito` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `fecha_creacion` varchar(20) DEFAULT NULL,
  `estado` varchar(20) DEFAULT NULL,
  `moneda` varchar(10) NOT NULL DEFAULT 'USD'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `carrito`
--

INSERT INTO `carrito` (`id_carrito`, `id_usuario`, `fecha_creacion`, `estado`, `moneda`) VALUES
(1, 1, '2026-10-10', 'activo', 'USD'),
(2, 2, '2026-10-11', 'activo', 'USD'),
(3, 3, '2026-10-11', 'comprado', 'USD'),
(4, 4, '2026-10-12', 'activo', 'USD'),
(6, 1, '2026-12-09 00:51:49', 'activo', 'USD'),
(7, 1, '2026-12-09 01:00:02', 'activo', 'USD'),
(8, 1, '2026-12-09 01:05:10', 'pendiente', 'USD'),
(9, 2, '2026-12-09 01:12:38', 'activo', 'USD'),
(10, 1, '2026-12-09 01:18:29', 'pendiente', 'USD'),
(11, 3, '2026-12-09 01:19:53', 'activo', 'USD'),
(12, 1, '2026-12-09 01:26:19', 'activo', 'COP'),
(13, 1, '2026-12-09 01:26:46', 'pendiente', 'USD'),
(14, 1, '2026-12-09 01:37:34', 'guardado', 'COP'),
(15, 1, '2026-12-09 01:51:08', 'pendiente', 'COP'),
(16, 1, '2026-12-09 01:51:12', 'activo', 'COP'),
(17, 1, '2026-12-09 02:54:32', 'pendiente', 'COP'),
(18, 1, '2026-12-09 02:57:43', 'pendiente', 'COP'),
(19, 1, '2026-12-09 02:57:46', 'cancelado', 'COP'),
(20, 1, '2026-12-09 02:57:49', 'comprado', 'COP'),
(21, 1, '2026-12-09 02:57:52', 'activo', 'COP');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categoria`
--

CREATE TABLE `categoria` (
  `id_categoria` int(11) NOT NULL,
  `tipo` varchar(30) DEFAULT NULL,
  `nombre` varchar(30) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `categoria`
--

INSERT INTO `categoria` (`id_categoria`, `tipo`, `nombre`) VALUES
(2, 'Alimento', 'Verduras'),
(3, 'Alimento', 'Tuberculos'),
(4, 'Alimento', 'Hortalizas');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_carrito`
--

CREATE TABLE `detalle_carrito` (
  `id_carrito` int(11) NOT NULL,
  `id_producto` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalle_carrito`
--

INSERT INTO `detalle_carrito` (`id_carrito`, `id_producto`, `cantidad`) VALUES
(1, 1, 2),
(1, 3, 1),
(2, 4, 3),
(3, 2, 1),
(4, 3, 5),
(7, 1, 2),
(8, 1, 9),
(8, 2, 15),
(8, 3, 15),
(9, 1, 1),
(9, 2, 1),
(9, 3, 11),
(10, 1, 5),
(10, 2, 9),
(10, 3, 5),
(11, 1, 5),
(11, 2, 9),
(12, 1, 1),
(12, 2, 1),
(12, 3, 1),
(13, 1, 1),
(13, 2, 1),
(13, 3, 1),
(14, 1, 13),
(14, 2, 14),
(14, 3, 9),
(15, 1, 13),
(15, 2, 14),
(15, 3, 9),
(16, 1, 13),
(16, 2, 14),
(16, 3, 9),
(17, 1, 1),
(17, 2, 1),
(17, 3, 1),
(18, 1, 1),
(18, 2, 1),
(18, 3, 1),
(19, 1, 1),
(19, 2, 1),
(19, 3, 1),
(20, 1, 1),
(20, 2, 1),
(20, 3, 1),
(21, 1, 1),
(21, 2, 1),
(21, 3, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_pedido`
--

CREATE TABLE `detalle_pedido` (
  `id_pedido` int(11) NOT NULL,
  `id_producto` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 1,
  `precio_unitario` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalle_pedido`
--

INSERT INTO `detalle_pedido` (`id_pedido`, `id_producto`, `cantidad`, `precio_unitario`) VALUES
(1, 1, 2, 5551),
(1, 3, 3, 2500),
(2, 4, 2, 3200),
(3, 3, 4, 2500),
(4, 2, 1, 555561);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `factura`
--

CREATE TABLE `factura` (
  `id_factura` int(11) NOT NULL,
  `id_pedido` int(11) DEFAULT NULL,
  `id_pago` int(11) DEFAULT NULL,
  `fecha_emision` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `factura`
--

INSERT INTO `factura` (`id_factura`, `id_pedido`, `id_pago`, `fecha_emision`) VALUES
(1, 1, 1, '2026-10-10'),
(2, 2, 2, '2026-10-11'),
(3, 3, 3, '2026-10-12'),
(4, 4, 4, '2026-10-12');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pago`
--

CREATE TABLE `pago` (
  `id_pago` int(11) NOT NULL,
  `id_pedido` int(11) DEFAULT NULL,
  `metodo_pago` varchar(20) DEFAULT NULL,
  `monto` int(11) DEFAULT NULL,
  `fecha_pago` varchar(20) DEFAULT NULL,
  `estado` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pago`
--

INSERT INTO `pago` (`id_pago`, `id_pedido`, `metodo_pago`, `monto`, `fecha_pago`, `estado`) VALUES
(1, 1, 'Tarjeta', 18602, '2026-10-10', 'aprobado'),
(2, 2, 'Nequi', 8200, '2026-10-11', 'aprobado'),
(3, 3, 'Nequi', 10000, '2026-10-12', 'pendiente'),
(4, 4, 'PSE', 555561, '2026-10-12', 'aprobado');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedido`
--

CREATE TABLE `pedido` (
  `id_pedido` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `fecha_estado` varchar(20) DEFAULT NULL,
  `estado` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedido`
--

INSERT INTO `pedido` (`id_pedido`, `id_usuario`, `fecha_estado`, `estado`) VALUES
(1, 1, '2026-10-10', 'entregado'),
(2, 2, '2026-10-11', 'enviado'),
(3, 3, '2026-10-12', 'preparando'),
(4, 4, '2026-10-12', 'pendiente');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id_producto` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `nombre` varchar(20) DEFAULT NULL,
  `estado_producto` varchar(20) DEFAULT NULL,
  `descripccion` varchar(20) DEFAULT NULL,
  `stock` int(11) DEFAULT NULL,
  `precio` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id_producto`, `id_usuario`, `nombre`, `estado_producto`, `descripccion`, `stock`, `precio`) VALUES
(1, 1, 'MANZANA', 'Verde', 'sadhiasdhhasdi', 15212123, 6300),
(2, 1, 'PERA', 'sadsadsad', 'asdsdasad', 45545, 8400),
(3, 3, 'MANGO', 'Fresca', 'Papa de la sabana', 800, 14700),
(4, 3, 'Tomate chonto', 'Maduro', 'Tomate de huerta', 650, 3200);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `producto_categoria`
--

CREATE TABLE `producto_categoria` (
  `id_producto` int(11) NOT NULL,
  `id_categoria` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `producto_categoria`
--

INSERT INTO `producto_categoria` (`id_producto`, `id_categoria`) VALUES
(2, 2),
(3, 3),
(4, 2),
(4, 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id_usuario` int(11) NOT NULL,
  `P_nombre` varchar(30) DEFAULT NULL,
  `S_nombre` varchar(30) DEFAULT NULL,
  `P_apellido` varchar(30) DEFAULT NULL,
  `S_apellido` varchar(30) DEFAULT NULL,
  `correo` varchar(40) DEFAULT NULL,
  `celular` varchar(15) DEFAULT NULL,
  `contrasena` varchar(255) NOT NULL,
  `tip_documento` varchar(5) DEFAULT NULL,
  `numero_documento` varchar(15) DEFAULT NULL,
  `rol` varchar(15) DEFAULT NULL,
  `direccion` varchar(40) DEFAULT NULL,
  `departamento` varchar(40) DEFAULT NULL,
  `municipio` varchar(40) DEFAULT NULL,
  `codigo_postal` varchar(40) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`id_usuario`, `P_nombre`, `S_nombre`, `P_apellido`, `S_apellido`, `correo`, `celular`, `contrasena`, `tip_documento`, `numero_documento`, `rol`, `direccion`, `departamento`, `municipio`, `codigo_postal`) VALUES
(1, 'Edwin2', 'Santiago', 'Contreras', 'Rivera', 'asd@asd.com', '123486597', '$2y$10$MnE.o0r6QYOh.', 'CC', '15963245', 'comprador', 'Calle X 123456', 'Amazonas', 'Leticia', '1111415'),
(2, 'Edwins', 'Santiago', 'Contreras', 'Rivera', 'Santiago@asd.com', '789456123', '$2y$10$IHjkscGWpGtrjgh1zkj6n.dTeO.9p2t7C.R4ESXoqzaJG4tJHq5ti', 'CC', '159753264759', 'comprador', 'Calle X 456', 'Amazonas', 'No c', '11114'),
(3, 'Maria', 'Camila', 'Gomez', 'Perez', 'maria@agrored.com', '3001234567', '$2y$10$IHjkscGWpGtrjgh1zkj6n.dTeO.9p2t7C.R4ESXoqzaJG4tJHq5ti', 'CC', '1020304050', 'vendedor', 'Carrera 10 20-30', 'Cundinamarca', 'Bogota', '110111'),
(4, 'Juan', 'Carlos', 'Rodriguez', 'Lopez', 'juan@agrored.com', '3012345678', '$2y$10$IHjkscGWpGtrjgh1zkj6n.dTeO.9p2t7C.R4ESXoqzaJG4tJHq5ti', 'CC', '80123456', 'vendedor', 'Calle 45 12-10', 'Boyaca', 'Tunja', '150001');

-- --------------------------------------------------------

--
-- Estructura Stand-in para la vista `vista_carritos_detalle`
-- (Véase abajo para la vista actual)
--
CREATE TABLE `vista_carritos_detalle` (
`carrito` int(11)
,`usuario` int(11)
,`estado` varchar(20)
,`moneda` varchar(10)
,`productos_pedidos` mediumtext
,`total_productos` decimal(45,2)
,`total_a_pagar` decimal(47,2)
,`fecha_creacion` varchar(20)
);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `carrito`
--
ALTER TABLE `carrito`
  ADD PRIMARY KEY (`id_carrito`),
  ADD KEY `fk_id_usuario` (`id_usuario`);

--
-- Indices de la tabla `categoria`
--
ALTER TABLE `categoria`
  ADD PRIMARY KEY (`id_categoria`);

--
-- Indices de la tabla `detalle_carrito`
--
ALTER TABLE `detalle_carrito`
  ADD PRIMARY KEY (`id_carrito`,`id_producto`),
  ADD KEY `fk_dc_producto` (`id_producto`);

--
-- Indices de la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  ADD PRIMARY KEY (`id_pedido`,`id_producto`),
  ADD KEY `fk_dp_producto` (`id_producto`);

--
-- Indices de la tabla `factura`
--
ALTER TABLE `factura`
  ADD PRIMARY KEY (`id_factura`),
  ADD KEY `fk_id_pedido_factura` (`id_pedido`),
  ADD KEY `fk_id_pago_factura` (`id_pago`);

--
-- Indices de la tabla `pago`
--
ALTER TABLE `pago`
  ADD PRIMARY KEY (`id_pago`),
  ADD KEY `fk_id_pedido_pago` (`id_pedido`);

--
-- Indices de la tabla `pedido`
--
ALTER TABLE `pedido`
  ADD PRIMARY KEY (`id_pedido`),
  ADD KEY `fk_id_usuario_pedido` (`id_usuario`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id_producto`),
  ADD KEY `fk_id_usuario_productos` (`id_usuario`);

--
-- Indices de la tabla `producto_categoria`
--
ALTER TABLE `producto_categoria`
  ADD PRIMARY KEY (`id_producto`,`id_categoria`),
  ADD KEY `fk_pc_categoria` (`id_categoria`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id_usuario`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `carrito`
--
ALTER TABLE `carrito`
  MODIFY `id_carrito` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT de la tabla `categoria`
--
ALTER TABLE `categoria`
  MODIFY `id_categoria` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `factura`
--
ALTER TABLE `factura`
  MODIFY `id_factura` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `pago`
--
ALTER TABLE `pago`
  MODIFY `id_pago` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `pedido`
--
ALTER TABLE `pedido`
  MODIFY `id_pedido` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id_producto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id_usuario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

-- --------------------------------------------------------

--
-- Estructura para la vista `vista_carritos_detalle`
--
DROP TABLE IF EXISTS `vista_carritos_detalle`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vista_carritos_detalle`  AS SELECT `c`.`id_carrito` AS `carrito`, `c`.`id_usuario` AS `usuario`, `c`.`estado` AS `estado`, `c`.`moneda` AS `moneda`, group_concat(concat(`p`.`nombre`,' x',`dc`.`cantidad`) order by `dc`.`id_producto` ASC separator ' | ') AS `productos_pedidos`, CASE WHEN `c`.`moneda` = 'USD' THEN round(sum(`dc`.`cantidad` * `p`.`precio`) / 4200,2) ELSE round(sum(`dc`.`cantidad` * `p`.`precio`),2) END AS `total_productos`, CASE WHEN `c`.`moneda` = 'USD' THEN round(sum(`dc`.`cantidad` * `p`.`precio`) / 4200 + 2.50 + sum(`dc`.`cantidad` * `p`.`precio`) / 4200 * 0.10,2) ELSE round(sum(`dc`.`cantidad` * `p`.`precio`) + 10500 + sum(`dc`.`cantidad` * `p`.`precio`) * 0.10,2) END AS `total_a_pagar`, `c`.`fecha_creacion` AS `fecha_creacion` FROM ((`carrito` `c` join `detalle_carrito` `dc` on(`c`.`id_carrito` = `dc`.`id_carrito`)) join `productos` `p` on(`dc`.`id_producto` = `p`.`id_producto`)) GROUP BY `c`.`id_carrito`, `c`.`id_usuario`, `c`.`estado`, `c`.`moneda`, `c`.`fecha_creacion` ;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `carrito`
--
ALTER TABLE `carrito`
  ADD CONSTRAINT `fk_id_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `detalle_carrito`
--
ALTER TABLE `detalle_carrito`
  ADD CONSTRAINT `fk_dc_carrito` FOREIGN KEY (`id_carrito`) REFERENCES `carrito` (`id_carrito`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_dc_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  ADD CONSTRAINT `fk_dp_pedido` FOREIGN KEY (`id_pedido`) REFERENCES `pedido` (`id_pedido`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_dp_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `factura`
--
ALTER TABLE `factura`
  ADD CONSTRAINT `fk_id_pago_factura` FOREIGN KEY (`id_pago`) REFERENCES `pago` (`id_pago`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_id_pedido_factura` FOREIGN KEY (`id_pedido`) REFERENCES `pedido` (`id_pedido`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `pago`
--
ALTER TABLE `pago`
  ADD CONSTRAINT `fk_id_pedido_pago` FOREIGN KEY (`id_pedido`) REFERENCES `pedido` (`id_pedido`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `pedido`
--
ALTER TABLE `pedido`
  ADD CONSTRAINT `fk_id_usuario_pedido` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `fk_id_usuario_productos` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `producto_categoria`
--
ALTER TABLE `producto_categoria`
  ADD CONSTRAINT `fk_pc_categoria` FOREIGN KEY (`id_categoria`) REFERENCES `categoria` (`id_categoria`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_pc_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
