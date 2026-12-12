import { useState } from "react";
import Swal from "sweetalert2";
import "../css/style2.css";
import logo from "../img/Logo_letras.png";

const API_LOGIN_URL = "http://localhost/AGRORED/static/php/iniciar_sesion.php";

export default function IniciarSesion() {
  const [busqueda, setBusqueda] = useState("");
  const [formData, setFormData] = useState({
    correo: "",
    contrasena: "",
  });
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const correoLimpio = formData.correo.trim();
    const contrasenaLimpia = formData.contrasena;

    if (!correoLimpio || !contrasenaLimpia) {
      Swal.fire({
        title: "Campos incompletos",
        text: "Por favor ingresa tu correo electrónico y contraseña.",
        icon: "warning",
      });
      return;
    }

    setEnviando(true);

    try {
      const body = new URLSearchParams();
      body.append("correo", correoLimpio);
      body.append("contrasena", contrasenaLimpia);

      const response = await fetch(API_LOGIN_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
        credentials: "include",
      });

      const contentType = response.headers.get("content-type") || "";
      let data = null;

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        data = { mensaje: text };
      }

      if (!response.ok || data.error || data.success === false) {
        Swal.fire({
          title: "Error al iniciar sesión",
          text: data.mensaje || data.message || "Verifica tus credenciales.",
          icon: "error",
        });
        return;
      }

      await Swal.fire({
        title: "¡Bienvenido a AGRORED!",
        text: data.mensaje || "Has iniciado sesión correctamente.",
        icon: "success",
        timer: 1400,
        showConfirmButton: false,
      });

      window.location.href = data.redirect || "/perfil";
    } catch (error) {
      Swal.fire({
        title: "Error de conexión",
        text: "No se pudo conectar con el servidor. Verifica que Apache esté activo.",
        icon: "error",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      {/* ================= NAVBAR (IGUAL A MENU ADMIN / CARRITO) ================= */}
      <nav>
        <div className="Navbar">
          <a href="#sec-inicio" className="logo-link">
            <img src={logo} alt="Logo AGRORED" className="imagen_logo" />
          </a>
          <a href="#sec-productos">Productos</a>
          <a href="#sec-noticias">Noticias</a>
          <a href="#sec-mejoras">Mejoras</a>
          <input
            type="search"
            placeholder="Arroz"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="botones">
            <a href="#sec-inicio-sesion">
              <input type="button" value="Iniciar" className="Iniciar" />
            </a>
            <a href="#sec-registrarse">
              <input
                type="button"
                value="Registrarse"
                className="Registrarse"
              />
            </a>
          </div>
        </div>
      </nav>
      {/* ================= FIN NAVBAR ================= */}

      {/* ================= FORMULARIO ================= */}
      <div className="login-container">
        <div className="login-side-image">
          <img
            src="https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Campo Agro"
          />
          <div className="image-content">
            <h2>
              Únete a la
              <br />
              <span>revolución</span>
              <br />
              del campo
            </h2>
            <p>
              Conectamos directamente a los productores locales con la ciudad.
            </p>
          </div>
        </div>

        <div className="login-form-side">
          <a href="#sec-inicio" className="logo-login">
            AGRO<span>RED</span>
          </a>

          <h3>¡Hola de nuevo!</h3>
          <p className="subtitle">Ingresa tus datos para continuar.</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="correo">Correo electrónico</label>
              <input
                type="email"
                id="correo"
                name="correo"
                placeholder="nombre@correo.com"
                value={formData.correo}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="contrasena">Contraseña</label>
              <input
                type="password"
                id="contrasena"
                name="contrasena"
                placeholder="••••••••"
                value={formData.contrasena}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn-login"
              disabled={enviando}
            >
              {enviando ? "Ingresando..." : "Iniciar Sesión"}
              <span className="material-icons-round">east</span>
            </button>
          </form>

          <div className="footer-links">
            <a href="#recuperar">¿Olvidaste tu contraseña?</a>
            <a href="#sec-registrarse" className="btn-register-link">
              ¿No tienes cuenta? Regístrate
            </a>
            <hr
              style={{
                border: 0,
                borderTop: "1px solid #eee",
                margin: "20px 0",
              }}
            />
            <a
              href="#sec-inicio"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <span
                className="material-icons-round"
                style={{ fontSize: "16px" }}
              >
                arrow_back
              </span>
              Volver a la tienda
            </a>
          </div>
        </div>
      </div>
      {/* ================= FIN FORMULARIO ================= */}

      {/* ================= FOOTER (IGUAL A MENU ADMIN / CARRITO) ================= */}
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
      {/* ================= FIN FOOTER ================= */}
    </>
  );
}