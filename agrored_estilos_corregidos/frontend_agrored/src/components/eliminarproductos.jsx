import React, { useState } from "react";
import Swal from "sweetalert2";
import "../css/eliminarproductos.css";
import logo from "../img/Logo_letras.png";
import papas from "../img/Papas.png";
import znahoria from "../img/Znahoria.png";

const PRODUCTOS_INICIALES = [
  {
    id: 1,
    nombre: "Papa Pastusa",
    descripcion:
      "Papa fresca de cultivo local, ideal para cocción y preparaciones diarias.",
    precio: "$45.000 / bulto",
    unidades: "25 bultos",
    imagen: papas,
  },
  {
    id: 2,
    nombre: "Zanahoria Fresca",
    descripcion:
      "Zanahoria seleccionada de excelente textura y sabor para comercio y hogar.",
    precio: "$32.000 / canastilla",
    unidades: "18 canastillas",
    imagen: znahoria,
  },
];

function EliminarProductos({
  productos: productosExternos,
  onEliminarProducto,
  esAdmin = true,
}) {
  const [productosInternos, setProductosInternos] = useState(PRODUCTOS_INICIALES);
  const [busqueda, setBusqueda] = useState("");

  const listaProductos = productosExternos ?? productosInternos;

  const productosFiltrados = listaProductos.filter((prod) => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return true;
    return (
      prod.nombre.toLowerCase().includes(q) ||
      prod.descripcion.toLowerCase().includes(q)
    );
  });

  const handleEliminar = async (producto) => {
    if (!esAdmin) {
      Swal.fire({
        title: "Acceso restringido",
        text: "Solo el administrador puede eliminar productos.",
        icon: "error",
        confirmButtonColor: "#14532d",
      });
      return;
    }

    const result = await Swal.fire({
      title: "¿Eliminar producto?",
      text: `Se quitará "${producto.nombre}" de la lista de productos.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      if (onEliminarProducto) {
        await onEliminarProducto(producto);
      } else {
        setProductosInternos((prev) =>
          prev.filter((item) => item.id !== producto.id)
        );
      }

      Swal.fire({
        title: "Eliminado",
        text: `"${producto.nombre}" fue eliminado correctamente.`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  return (
    <>
      {/* ===================== NAVBAR (ESTILO CARRITO) ===================== */}
      <nav>
        <div className="Navbar">
          <a href="#productos" className="logo-link">
            <img src={logo} alt="Logo AGRORED" className="imagen_logo" />
          </a>
          <a href="#productos">Productos</a>
          <a href="#noticias">Noticias</a>
          <a href="#mejoras">Mejoras</a>

          <input
            type="search"
            aria-label="Buscar producto"
            placeholder="Arroz"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="botones">
            <a href="#iniciar-sesion">
              <input type="button" value="Iniciar" className="Iniciar" />
            </a>
            <a href="#registrarse">
              <input type="button" value="Registrarse" className="Registrarse" />
            </a>
          </div>
        </div>
      </nav>

      {/* ===================== PRODUCTOS ===================== */}
      <section id="productos" className="tituloproductos">
        <div className="tituloproducto">
          <div>
            <h1>Productos</h1>
            <p>
              Acá se encuentran todos los productos que has subido (
              {productosFiltrados.length})
            </p>
          </div>
          <img src={znahoria} alt="Verduras" />
        </div>

        {productosFiltrados.length === 0 ? (
          <div className="opciones opciones--vacia">
            <p id="descripcion-vacio">
              No hay productos para mostrar con ese filtro o ya fueron eliminados.
            </p>
          </div>
        ) : (
          productosFiltrados.map((producto) => (
            <article key={producto.id} className="opciones">
              <div className="imagen">
                <img src={producto.imagen} alt={producto.nombre} />
                <p id={`descripcion-${producto.id}`}>
                  <strong>{producto.nombre}:</strong> {producto.descripcion}
                </p>
              </div>

              <div className="atributos">
                <div className="atributo-item">
                  <span className="atributo-etiqueta">Precio</span>
                  <p className="parrafo">{producto.precio}</p>
                </div>

                <div className="atributo-item">
                  <span className="atributo-etiqueta">Unidades</span>
                  <p className="parrafo2">{producto.unidades}</p>
                </div>
              </div>

              {esAdmin && (
                <button
                  className="eliminar"
                  type="button"
                  onClick={() => handleEliminar(producto)}
                >
                  Eliminar
                </button>
              )}
            </article>
          ))
        )}
      </section>

      {/* ===================== FOOTER ===================== */}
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
              <li><a href="#productos">Productos</a></li>
              <li><a href="#noticias">Noticias</a></li>
              <li><a href="#mejoras">Mejoras</a></li>
              <li><a href="#categorias">Categorías</a></li>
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
    </>
  );
}

export default EliminarProductos;