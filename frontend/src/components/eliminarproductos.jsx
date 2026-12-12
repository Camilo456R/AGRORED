import React from "react";
import "../css/eliminar_productos.css";
import logo from "../img/Logo_letras.png";
import papas from "../img/Papas.png";
import znahoria from "../img/Znahoria.png";

// Página estática para eliminar productos (Navbar + Productos + Footer)
function EliminarProductos() {
  return (
    <>
      {/* ===================== NAVBAR ===================== */}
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

      {/* ===================== PRODUCTOS ===================== */}
      <section className="tituloproductos">
        {/* Título */}
        <div className="tituloproducto">
          <div>
            <h1>Productos</h1>
            <p>Acá se encuentran todos los productos que has subido</p>
          </div>
          <img src={znahoria} alt="Verduras" />
        </div>

        {/* Tarjeta de producto */}
        <div className="opciones">
          <div className="imagen">
            <img src={papas} alt="producto1" />
            <p id="descripcion">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Hic
              consequatur neque fuga vitae ratione repellat veniam enim saepe
              deserunt, corporis magni nisi minus facere obcaecati delectus.
              Soluta pariatur iure molestiae?
            </p>
          </div>

          <div className="atributos">
            <div className="atributo-item">
              <label htmlFor="precio-1">Precio</label>
              <p id="precio-1" className="parrafo">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde
                neque quisquam eaque culpa.
              </p>
            </div>

            <div className="atributo-item">
              <label htmlFor="unidades-1">Unidades</label>
              <p id="unidades-1" className="parrafo2">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde
                neque quisquam eaque culpa.
              </p>
            </div>
          </div>

          <button className="eliminar" type="button">
            Eliminar
          </button>
        </div>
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