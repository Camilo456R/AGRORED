import React from "react";
import "../css/pago.css";
import logo from "../img/Logo_letras.png";

// Página estática de pago (Navbar + Pago + Footer)
function Pago() {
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

      {/* ===================== PAGO ===================== */}
      <section className="pago-wrapper">
        <header className="header-pago">
          <h1>Pago</h1>
        </header>

        <main className="outer-card">
          <section className="thanks-banner">
            <h2>
              GRACIAS POR AYUDAR
              <br />
              AL CAMPO!!!
            </h2>
          </section>

          <div className="checkout-container">
            {/* ---------- Método de pago ---------- */}
            <section className="payment-section">
              <h3 className="payment-section-title">Método de pago</h3>

              <form id="form-pago" autoComplete="off">
                <div className="card-option-box">
                  <div className="card-header-option">
                    <input
                      type="radio"
                      id="tarjeta"
                      name="metodo"
                      value="tarjeta"
                      className="custom-radio"
                      defaultChecked
                    />
                    <div className="header-text-container">
                      <label htmlFor="tarjeta" className="header-title">
                        Tarjeta de crédito
                      </label>
                      <span className="header-subtitle">
                        Paga de forma segura con tu tarjeta de crédito o débito.
                      </span>
                    </div>
                  </div>

                  <div id="campos-tarjeta">
                    <div className="inputs-row-top">
                      <div className="input-wrapper field-card-number">
                        <input
                          type="text"
                          id="num-tarjeta"
                          maxLength="19"
                          placeholder="Número de tarjeta"
                        />
                        <div className="input-icon-right">
                          <div className="icon-card" />
                        </div>
                      </div>

                      <div className="input-wrapper field-exp">
                        <input
                          type="text"
                          id="exp-tarjeta"
                          maxLength="5"
                          placeholder="MM/AA"
                        />
                      </div>

                      <div className="input-wrapper field-cvc">
                        <input
                          type="text"
                          id="cvc-tarjeta"
                          maxLength="4"
                          placeholder="CVC/CVV"
                        />
                        <div className="input-icon-right">
                          <button
                            type="button"
                            className="icon-info"
                            id="btn-info-cvc"
                            aria-label="Información sobre CVC/CVV"
                          >
                            i
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="input-wrapper field-name">
                      <input
                        type="text"
                        id="nombre-titular"
                        placeholder="Nombre del titular"
                      />
                    </div>
                  </div>
                </div>

                <div className="paypal-option-box">
                  <div className="paypal-left">
                    <input
                      type="radio"
                      id="paypal"
                      name="metodo"
                      value="paypal"
                      className="custom-radio"
                    />
                    <div className="header-text-container">
                      <label htmlFor="paypal" className="header-title">
                        PayPal
                      </label>
                      <span className="header-subtitle">
                        Pagarás a través de tu cuenta de PayPal.
                      </span>
                    </div>
                  </div>
                  <div className="paypal-logo">PayPal</div>
                </div>

                <div className="action-buttons">
                  <button type="button" className="btn-pagar" id="btn-pagar">
                    Pagar ahora
                  </button>
                  <button type="button" className="btn-cancelar" id="btn-cancelar">
                    Cancelar
                  </button>
                </div>
              </form>
            </section>

            {/* ---------- Resumen ---------- */}
            <section className="summary-section">
              <h3 className="summary-title">Resumen</h3>

              <div className="products-grid">
                <div className="product-item">
                  <img
                    src="https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=100&auto=format&fit=crop&q=80"
                    alt="Arándanos"
                    className="product-img"
                  />
                  <div className="product-details">
                    <span className="product-name">Arándanos Orgánicos</span>
                    <span className="product-price">$4.99</span>
                  </div>
                </div>

                <div className="product-item">
                  <img
                    src="https://images.unsplash.com/photo-1553279768-865429fa0078?w=100&auto=format&fit=crop&q=80"
                    alt="Mangos"
                    className="product-img"
                  />
                  <div className="product-details">
                    <span className="product-name">Mangos Ataulfo</span>
                    <span className="product-price">$3.50</span>
                  </div>
                </div>

                <div className="product-item">
                  <img
                    src="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=100&auto=format&fit=crop&q=80"
                    alt="Manzanas"
                    className="product-img"
                  />
                  <div className="product-details">
                    <span className="product-name">Manzanas Honeycrisp</span>
                    <span className="product-price">$1.50</span>
                  </div>
                </div>

                <div className="product-item">
                  <img
                    src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=100&auto=format&fit=crop&q=80"
                    alt="Peras"
                    className="product-img"
                  />
                  <div className="product-details">
                    <span className="product-name">Peras Anjou</span>
                    <span className="product-price">$2.00</span>
                  </div>
                </div>
              </div>

              <div className="coupon-row" id="btn-vale" role="button" tabIndex={0}>
                <span>¿TIENES UN VALE?</span>
                <span>▼</span>
              </div>

              <table className="totals-table">
                <tbody>
                  <tr>
                    <td>SUBTOTAL</td>
                    <td className="amount">$11.99</td>
                  </tr>
                  <tr>
                    <td>ENVÍO</td>
                    <td className="amount">GRATIS</td>
                  </tr>
                  <tr>
                    <td>IMPUESTOS</td>
                    <td className="amount">$1.20</td>
                  </tr>
                  <tr className="total-row">
                    <td>TOTAL</td>
                    <td className="amount" id="precio-total">$13.19</td>
                  </tr>
                </tbody>
              </table>
            </section>
          </div>
        </main>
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

export default Pago;