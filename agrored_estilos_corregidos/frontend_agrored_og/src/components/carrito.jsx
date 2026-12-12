import React, { useState } from "react";
import "../css/carrito.css";
import logo from "../img/Logo_letras.png";

const TASA_USD_A_COP = 4200;

function Carrito() {
  const [items, setItems] = useState([
    {
      id_producto: 1,
      nombre: "MANZANA",
      descripcion: "Manzana dulce, crujiente y jugosa, perfecta para un snack.",
      precioUsd: 1.5,
      cantidad: 1,
      imagen: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200",
    },
    {
      id_producto: 2,
      nombre: "PERA",
      descripcion: "Fruta suave y dulce con un ligero toque cítrico, ideal para ensaladas.",
      precioUsd: 2.0,
      cantidad: 1,
      imagen: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=200",
    },
    {
      id_producto: 3,
      nombre: "MANGO",
      descripcion: "Conocido por su sabor dulce y pulpa mantecosa, sin hebras.",
      precioUsd: 3.5,
      cantidad: 1,
      imagen: "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=200",
    },
  ]);

  const [formData, setFormData] = useState({
    id_usuario: "1",
    estado: "activo",
    moneda: "USD",
  });

  const [enviando, setEnviando] = useState(false);
  const [ultimoGuardado, setUltimoGuardado] = useState(null);

  const esCop = formData.moneda === "COP";

  const convertirMonto = (montoUsd) => {
    return esCop ? montoUsd * TASA_USD_A_COP : montoUsd;
  };

  const formatearMoneda = (montoUsd) => {
    const valor = convertirMonto(montoUsd);
    if (esCop) {
      return `$${Math.round(valor).toLocaleString("es-CO")} COP`;
    }
    return `$${valor.toFixed(2)} USD`;
  };

  const aumentarCantidad = (id_producto) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id_producto === id_producto
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  };

  const disminuirCantidad = (id_producto) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id_producto === id_producto && item.cantidad > 0
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      )
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const itemsActivos = items.filter((item) => item.cantidad > 0);

  const subtotalUsd = items.reduce(
    (acc, item) => acc + item.precioUsd * item.cantidad,
    0
  );
  const envioUsd = subtotalUsd > 0 ? 2.5 : 0;
  const impuestoUsd = subtotalUsd * 0.1;
  const totalUsd = subtotalUsd + envioUsd + impuestoUsd;

  const handleComprar = async (e) => {
    e.preventDefault();

    const itemsPayload = itemsActivos.map((item) => ({
      id_producto: Number(item.id_producto),
      cantidad: Number(item.cantidad),
    }));

    if (itemsPayload.length === 0) {
      alert("Selecciona al menos 1 producto con cantidad mayor a 0.");
      return;
    }

    setEnviando(true);

    const payload = {
      id_usuario: Number(formData.id_usuario),
      estado: formData.estado,
      moneda: formData.moneda,
      items: itemsPayload,
    };

    try {
      const response = await fetch(
        "http://localhost/api_rest_agrored/guardar_carrito.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (response.ok && data.ok) {
        const snapshotGuardado = {
          id_carrito: data.id_carrito,
          id_usuario: payload.id_usuario,
          estado: payload.estado,
          moneda: payload.moneda,
          total_formateado: formatearMoneda(totalUsd),
          productos: itemsActivos.map((prod) => ({
            id_producto: prod.id_producto,
            nombre: prod.nombre,
            cantidad: prod.cantidad,
            subtotal_formateado: formatearMoneda(prod.precioUsd * prod.cantidad),
          })),
        };

        setUltimoGuardado(snapshotGuardado);
        alert(
          `✅ Pedido registrado correctamente\nID Carrito: #${data.id_carrito} | Estado: ${payload.estado} | Moneda: ${payload.moneda} | Total: ${formatearMoneda(totalUsd)}`
        );
      } else {
        alert(`❌ Error: ${data.mensaje || "No se pudo guardar el carrito"}`);
      }
    } catch (error) {
      console.error("Error HTTP:", error);
      alert(
        "❌ No se pudo conectar con el servidor. Revisa que Apache y MariaDB estén activos en XAMPP."
      );
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <nav>
        <div className="Navbar">
          <a href="/templates/index.html" className="logo-link">
            <img src={logo} alt="Logo AGRORED" className="imagen_logo" />
          </a>
          <a href="#productos">Productos</a>
          <a href="#noticias">Noticias</a>
          <a href="#mejoras">Mejoras</a>
          <input type="search" placeholder="Arroz" />

          <div className="botones">
            <a href="/templates/iniciar_sesion.html">
              <input type="button" value="Iniciar" className="Iniciar" />
            </a>
            <a href="/templates/registrarse.html">
              <input type="button" value="Registrarse" className="Registrarse" />
            </a>
          </div>
        </div>
      </nav>

      <div className="page">
        <div className="carrito-header">
          <h1 className="titulo">Carrito de Compras</h1>
        </div>

        <form className="cart-card" onSubmit={handleComprar}>
          <div className="productos-lista">
            {items.map((item) => {
              const subtotalItemUsd = item.precioUsd * item.cantidad;
              return (
                <div className="item-row" key={item.id_producto}>
                  <div className="item-img">
                    <img src={item.imagen} alt={item.nombre} />
                  </div>
                  <div className="item-info">
                    <div className="item-title-row">
                      <h3>{item.nombre}</h3>
                      <span className="badge-id">ID Prod: #{item.id_producto}</span>
                    </div>
                    <p>{item.descripcion}</p>
                    <div className="price-row">
                      <span className="price">
                        Unitario: {formatearMoneda(item.precioUsd)}
                      </span>
                      <span className="item-subtotal">
                        Subtotal: {formatearMoneda(subtotalItemUsd)}
                      </span>
                    </div>
                  </div>
                  <div className="qty-box">
                    <input
                      type="text"
                      className="qty-input"
                      value={`${item.cantidad} pcs`}
                      readOnly
                    />
                    <div className="qty-arrows">
                      <button
                        type="button"
                        className="qty-up"
                        aria-label={`Aumentar cantidad de ${item.nombre}`}
                        onClick={() => aumentarCantidad(item.id_producto)}
                      >
                        &#9650;
                      </button>
                      <button
                        type="button"
                        className="qty-down"
                        aria-label={`Disminuir cantidad de ${item.nombre}`}
                        onClick={() => disminuirCantidad(item.id_producto)}
                      >
                        &#9660;
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <hr className="divider" />

          <div className="order-meta-card">
            <h3 className="section-heading">Configuración del Pedido</h3>
            <div className="meta-grid">
              <div className="meta-field">
                <label htmlFor="id_usuario">ID Usuario</label>
                <input
                  id="id_usuario"
                  type="number"
                  name="id_usuario"
                  min="1"
                  value={formData.id_usuario}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="meta-field">
                <label htmlFor="estado">Estado del pedido</label>
                <select
                  id="estado"
                  name="estado"
                  value={formData.estado}
                  onChange={handleChange}
                >
                  <option value="activo">activo</option>
                  <option value="pendiente">pendiente</option>
                  <option value="comprado">comprado</option>
                  <option value="cancelado">cancelado</option>
                </select>
              </div>

              <div className="meta-field">
                <label htmlFor="moneda">Moneda</label>
                <select
                  id="moneda"
                  name="moneda"
                  value={formData.moneda}
                  onChange={handleChange}
                >
                  <option value="USD">USD (Dólares)</option>
                  <option value="COP">COP (Pesos Colombianos)</option>
                </select>
              </div>
            </div>
          </div>

          <hr className="divider" />

          <div className="bottom-section">
            <div className="summary-col">
              <div className="summary-box">
                <div className="line">
                  <span>Productos seleccionados:</span>
                  <span>{itemsActivos.length}</span>
                </div>
                <div className="line">
                  <span>Moneda:</span>
                  <span>{formData.moneda}</span>
                </div>
                <div className="line">
                  <span>Subtotal:</span>
                  <span id="subtotal-value">{formatearMoneda(subtotalUsd)}</span>
                </div>
                <div className="line">
                  <span>Envío:</span>
                  <span id="envio-value">{formatearMoneda(envioUsd)}</span>
                </div>
                <div className="line">
                  <span>Impuesto (10%):</span>
                  <span id="impuesto-value">{formatearMoneda(impuestoUsd)}</span>
                </div>
              </div>
              <div className="total-box">
                Total a pagar: <span id="total-value">{formatearMoneda(totalUsd)}</span>
              </div>
            </div>

            <div className="action-col">
              <button
                type="submit"
                className="btn btn-comprar"
                disabled={enviando}
              >
                {enviando ? "Guardando..." : <>Comprar y Guardar &#128722;</>}
              </button>
              <button type="button" className="btn btn-volver">
                &#9664;&#9664;&#9664; Volver a tienda
              </button>
            </div>
          </div>

          {ultimoGuardado && (
            <div className="guardado-box">
              <div className="guardado-header">
                <strong>Último pedido registrado</strong>
                <span className="badge-id-carrito">
                  ID Carrito: #{ultimoGuardado.id_carrito} · {ultimoGuardado.moneda}
                </span>
              </div>
              <p className="guardado-meta">
                Usuario: <strong>#{ultimoGuardado.id_usuario}</strong> · Estado:{" "}
                <strong>{ultimoGuardado.estado}</strong> · Moneda:{" "}
                <strong>{ultimoGuardado.moneda}</strong> · Total:{" "}
                <strong>{ultimoGuardado.total_formateado}</strong>
              </p>
              <ul className="guardado-lista">
                {ultimoGuardado.productos.map((p) => (
                  <li key={p.id_producto}>
                    #{p.id_producto} {p.nombre} — Cant: {p.cantidad} —
                    Subtotal: {p.subtotal_formateado}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>
      </div>

      <footer className="pie-pagina">
        <div className="contenedor-footer">
          <div className="columna-footer">
            <h3>AGRORED</h3>
            <p>
              Conectando el campo con tu mesa. Llena el formulario y empieza a
              vender o comprar productos frescos de la mejor calidad.
            </p>
          </div>

          <div className="columna-footer">
            <h4>Navegación</h4>
            <ul>
              <li>
                <a href="#productos">Productos</a>
              </li>
              <li>
                <a href="#noticias">Noticias</a>
              </li>
              <li>
                <a href="#mejoras">Mejoras</a>
              </li>
              <li>
                <a href="#categorias">Categorías</a>
              </li>
            </ul>
          </div>

          <div className="columna-footer">
            <h4>Soporte</h4>
            <ul>
              <li>
                <a href="#faq">Preguntas Frecuentes</a>
              </li>
              <li>
                <a href="#terminos">Términos y Condiciones</a>
              </li>
              <li>
                <a href="#privacidad">Política de Privacidad</a>
              </li>
              <li>
                <a href="#contacto">Contacto</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="copyright-footer">
          <p>&copy; 2026 AGRORED. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}

export default Carrito;