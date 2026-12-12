import { useState } from "react";
import Swal from "sweetalert2";
import "../css/registrar_productos.css";
import logo from "../img/Logo_letras.png";

const API_PRODUCTOS = "http://localhost/api_rest_agrored/productos/productos.php";

const CATEGORIAS_DISPONIBLES = [
  "Verduras",
  "Frutas",
  "Granos",
  "Tubérculos",
  "Lácteos",
  "Hierbas y Aromáticas",
];

const UNIDADES_DISPONIBLES = ["kg", "lb", "unidad", "arroba", "bulto", "caja"];

const ETIQUETAS_DISPONIBLES = ["Fresco", "Orgánico", "Cosecha", "Oferta"];

const IMAGEN_POR_DEFECTO =
  "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80";

export default function RegistrarProducto({
  esAdmin = true,
  onProductoRegistrado = () => {},
}) {
  const [busquedaNavbar, setBusquedaNavbar] = useState("");
  const [formData, setFormData] = useState({
    nombre: "",
    categoria: "Verduras",
    precio: "",
    unidad: "kg",
    stock: "",
    etiqueta: "Fresco",
    imagen: "",
    descripcion: "",
  });

  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLimpiar = () => {
    setFormData({
      nombre: "",
      categoria: "Verduras",
      precio: "",
      unidad: "kg",
      stock: "",
      etiqueta: "Fresco",
      imagen: "",
      descripcion: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!esAdmin) {
      Swal.fire({
        icon: "error",
        title: "Acceso denegado",
        text: "Solo el administrador puede registrar productos.",
      });
      return;
    }

    const nombreLimpio = formData.nombre.trim();
    const precioNum = Number(formData.precio);
    const stockNum = Number(formData.stock);
    const descripcionLimpia = formData.descripcion.trim();

    if (!nombreLimpio || !descripcionLimpia) {
      Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Ingresa el nombre y la descripción del producto.",
      });
      return;
    }

    if (Number.isNaN(precioNum) || precioNum <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Precio inválido",
        text: "El precio debe ser mayor a 0.",
      });
      return;
    }

    if (!Number.isInteger(stockNum) || stockNum < 0) {
      Swal.fire({
        icon: "warning",
        title: "Stock inválido",
        text: "El stock debe ser un número entero igual o mayor a 0.",
      });
      return;
    }

    const payload = {
      nombre: nombreLimpio,
      categoria: formData.categoria,
      precio: precioNum,
      unidad: formData.unidad,
      stock: stockNum,
      etiqueta: formData.etiqueta,
      imagen: formData.imagen.trim() || IMAGEN_POR_DEFECTO,
      descripcion: descripcionLimpia,
    };

    setEnviando(true);

    try {
      const response = await fetch(API_PRODUCTOS, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || data.error) {
        throw new Error(
          data.error || data.mensaje || "No se pudo registrar el producto."
        );
      }

      const productoCreado = {
        id: data.id_producto ?? data.id ?? Date.now(),
        ...payload,
      };

      onProductoRegistrado(productoCreado);

      await Swal.fire({
        icon: "success",
        title: "¡Producto registrado!",
        text: `"${payload.nombre}" se guardó correctamente.`,
        confirmButtonColor: "#16a34a",
      });

      handleLimpiar();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error al registrar",
        text:
          error.message ||
          "Revisa la conexión con el servidor o el endpoint PHP.",
      });
    } finally {
      setEnviando(false);
    }
  };

  if (!esAdmin) {
    return null;
  }

  const precioFormateado =
    Number(formData.precio) > 0
      ? `$${Number(formData.precio).toLocaleString("es-CO")} / ${formData.unidad}`
      : `$0 / ${formData.unidad}`;

  return (
    <div className="registro-producto-page">
      {/* ================= NAVBAR (IGUAL A MENU ADMIN) ================= */}
      <nav>
        <div className="Navbar">
          <a href="#sec-inicio" className="logo-link">
            <img src={logo} alt="AgroRed" className="imagen_logo" />
          </a>
          <a href="#sec-productos">Productos</a>
          <a href="#sec-noticias">Noticias</a>
          <a href="#sec-mejoras">Mejoras</a>
          <input
            type="search"
            placeholder="Arroz"
            value={busquedaNavbar}
            onChange={(e) => setBusquedaNavbar(e.target.value)}
          />

          <div className="botones">
            <a href="#sec-inicio-sesion">
              <input type="button" value="Iniciar" className="Iniciar" />
            </a>
            <a href="#sec-registrarse">
              <input type="button" value="Registrarse" className="Registrarse" />
            </a>
          </div>
        </div>
      </nav>

      {/* ================= FORMULARIO + VISTA PREVIA ================= */}
      <main className="registro-producto-main">
        <div className="registro-producto-contenedor">
          <div className="registro-encabezado">
            <h2>Registrar Producto</h2>
            <p>
              Completa los datos del producto agrícola y revisa su vista previa
              en tiempo real.
            </p>
          </div>

          <div className="registro-grid">
            <form className="formulario-producto" onSubmit={handleSubmit}>
              <div className="campo-grupo">
                <label htmlFor="prod-nombre">Nombre del producto</label>
                <input
                  id="prod-nombre"
                  type="text"
                  name="nombre"
                  placeholder="Ej. Tomate Chonto"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="fila-doble">
                <div className="campo-grupo">
                  <label htmlFor="prod-categoria">Categoría</label>
                  <select
                    id="prod-categoria"
                    name="categoria"
                    value={formData.categoria}
                    onChange={handleChange}
                  >
                    {CATEGORIAS_DISPONIBLES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="campo-grupo">
                  <label htmlFor="prod-etiqueta">Etiqueta</label>
                  <select
                    id="prod-etiqueta"
                    name="etiqueta"
                    value={formData.etiqueta}
                    onChange={handleChange}
                  >
                    {ETIQUETAS_DISPONIBLES.map((etiq) => (
                      <option key={etiq} value={etiq}>
                        {etiq}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="fila-triple">
                <div className="campo-grupo">
                  <label htmlFor="prod-precio">Precio (COP)</label>
                  <input
                    id="prod-precio"
                    type="number"
                    name="precio"
                    min="1"
                    step="any"
                    placeholder="Ej. 3500"
                    value={formData.precio}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="campo-grupo">
                  <label htmlFor="prod-unidad">Unidad</label>
                  <select
                    id="prod-unidad"
                    name="unidad"
                    value={formData.unidad}
                    onChange={handleChange}
                  >
                    {UNIDADES_DISPONIBLES.map((unid) => (
                      <option key={unid} value={unid}>
                        {unid}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="campo-grupo">
                  <label htmlFor="prod-stock">Stock</label>
                  <input
                    id="prod-stock"
                    type="number"
                    name="stock"
                    min="0"
                    step="1"
                    placeholder="Ej. 50"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="campo-grupo">
                <label htmlFor="prod-imagen">URL de la imagen</label>
                <input
                  id="prod-imagen"
                  type="url"
                  name="imagen"
                  placeholder="https://ejemplo.com/producto.jpg"
                  value={formData.imagen}
                  onChange={handleChange}
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="prod-descripcion">Descripción</label>
                <textarea
                  id="prod-descripcion"
                  name="descripcion"
                  rows="3"
                  placeholder="Describe la calidad, origen o presentación del producto..."
                  value={formData.descripcion}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="acciones-formulario">
                <button
                  type="submit"
                  className="btn-registrar"
                  disabled={enviando}
                >
                  {enviando ? "Guardando..." : "Registrar producto"}
                </button>

                <button
                  type="button"
                  className="btn-limpiar"
                  onClick={handleLimpiar}
                  disabled={enviando}
                >
                  Limpiar
                </button>
              </div>
            </form>

            <aside className="vista-previa-card" aria-label="Vista previa del producto">
              <span className="vista-previa-titulo">Vista previa</span>

              <article className="tarjeta">
                <div className="imagen-contenedor">
                  <img
                    src={formData.imagen.trim() || IMAGEN_POR_DEFECTO}
                    alt={formData.nombre.trim() || "Vista previa del producto"}
                    onError={(e) => {
                      e.currentTarget.src = IMAGEN_POR_DEFECTO;
                    }}
                  />
                  {formData.etiqueta && (
                    <span className="etiqueta">{formData.etiqueta}</span>
                  )}
                </div>

                <div className="info-tarjeta">
                  <h3>{formData.nombre.trim() || "Nombre del producto"}</h3>
                  <p>
                    {formData.descripcion.trim() ||
                      "La descripción del producto aparecerá aquí."}
                  </p>
                  <div className="pie-tarjeta">
                    <span className="precio">{precioFormateado}</span>
                    <button type="button" className="boton-comprar">
                      Ver más
                    </button>
                  </div>
                </div>
              </article>
            </aside>
          </div>
        </div>
      </main>

      {/* ================= FOOTER (IGUAL A MENU ADMIN) ================= */}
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
              <li><a href="#sec-productos">Productos</a></li>
              <li><a href="#sec-noticias">Noticias</a></li>
              <li><a href="#sec-mejoras">Mejoras</a></li>
              <li><a href="#sec-categoria">Categorías</a></li>
            </ul>
          </div>

          <div className="columna-footer">
            <h4>Soporte</h4>
            <ul>
              <li><a href="#faq">Preguntas Frecuentes</a></li>
              <li><a href="#terminos">Términos y Condiciones</a></li>
              <li><a href="#privacidad">Política de Privacidad</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div className="copyright-footer">
          <p>&copy; 2026 AGRORED. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}