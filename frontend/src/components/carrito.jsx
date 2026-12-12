import React from "react";
import "../css/carrito.css";
import logo from "../img/Logo_letras.png";

// Página estática del carrito de AGRORED (Navbar + Carrito + Footer)
function Carrito() {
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

      {/* ===================== CARRITO ===================== */}
    <div className="page">
        <h1 className="titulo">Carrito</h1>

        <div className="cart-card">
          {/* Producto 1 */}
          <div className="item-row">
            <div className="item-img">
              <img
                src="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200"
                alt="MANZANA"
              />
            </div>
            <div className="item-info">
              <h3>MANZANA</h3>
              <p>Manzana dulce, crujiente y jugosa, perfecta para un snack.</p>
              <div className="price">$1.50</div>
            </div>
            <div className="qty-box">
              <input type="text" className="qty-input" value="1 pcs" readOnly />
              <div className="qty-arrows">
                <button type="button" className="qty-up" aria-label="Aumentar cantidad de MANZANA">&#9650;</button>
                <button type="button" className="qty-down" aria-label="Disminuir cantidad de MANZANA">&#9660;</button>
              </div>
            </div>
          </div>

          {/* Producto 2 */}
          <div className="item-row">
            <div className="item-img">
              <img
                src="https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=200"
                alt="PERA"
              />
            </div>
            <div className="item-info">
              <h3>PERA</h3>
              <p>Fruta suave y dulce con un ligero toque cítrico, ideal para ensaladas.</p>
              <div className="price">$2.00</div>
            </div>
            <div className="qty-box">
              <input type="text" className="qty-input" value="1 pcs" readOnly />
              <div className="qty-arrows">
                <button type="button" className="qty-up" aria-label="Aumentar cantidad de PERA">&#9650;</button>
                <button type="button" className="qty-down" aria-label="Disminuir cantidad de PERA">&#9660;</button>
              </div>
            </div>
          </div>

          {/* Producto 3 */}
          <div className="item-row">
            <div className="item-img">
              <img
                src="https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=200"
                alt="MANGO"
              />
            </div>
            <div className="item-info">
              <h3>MANGO</h3>
              <p>Conocido por su sabor dulce y pulpa mantecosa, sin hebras.</p>
              <div className="price">$3.50</div>
            </div>
            <div className="qty-box">
              <input type="text" className="qty-input" value="1 pcs" readOnly />
              <div className="qty-arrows">
                <button type="button" className="qty-up" aria-label="Aumentar cantidad de MANGO">&#9650;</button>
                <button type="button" className="qty-down" aria-label="Disminuir cantidad de MANGO">&#9660;</button>
              </div>
            </div>
          </div>

          <hr className="divider" />

          {/* Resumen y acciones */}
          <div className="bottom-section">
            <div className="summary-col">
              <div className="summary-box">
                <div className="line">
                  <span>Subtotal:</span>
                  <span id="subtotal-value">$7.00</span>
                </div>
                <div className="line">
                  <span>Envío:</span>
                  <span id="envio-value">$2.50</span>
                </div>
                <div className="line">
                  <span>Impuesto:</span>
                  <span id="impuesto-value">$0.70</span>
                </div>
              </div>
              <div className="total-box">
                Total: <span id="total-value">$10.20</span>
              </div>
            </div>

            <div className="action-col">
              <button type="button" className="btn btn-comprar">
                Comprar &#128722;
              </button>
              <button type="button" className="btn btn-volver">
                &#9664;&#9664;&#9664; Volver a tienda
              </button>
            </div>
          </div>
        </div>
      </div>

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

export default Carrito;