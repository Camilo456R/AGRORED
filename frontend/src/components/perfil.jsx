import { useState } from "react";
import Swal from "sweetalert2";
//import "../assets/css/perfil.css"; // Ajusta la ruta según dónde guardes tu CSS
const logoLetras = "";
export default function PerfilUsuario() {
  const [busqueda, setBusqueda] = useState("");

  // Puedes reemplazar estos valores con datos de tu API o sesión
  const [usuario] = useState({
    nombreVisible: "Usuario X",
    nombre: "",
    correo: "",
    telefono: "",
    direccion: "",
    descripcion: "",
  });

  const handleVentas = () => {
    Swal.fire({
      title: "Ventas",
      text: "Aquí podrás revisar el historial y estado de tus ventas.",
      icon: "info",
    });
  };

  const handleSeguridad = () => {
    Swal.fire({
      title: "Seguridad",
      text: "Gestiona tu contraseña y la seguridad de tu cuenta.",
      icon: "info",
    });
  };

  const handleCarrito = () => {
    Swal.fire({
      title: "Carrito de compras",
      text: "Revisa los productos seleccionados en tu carrito.",
      icon: "info",
    });
  };

  const handleFavoritos = () => {
    Swal.fire({
      title: "Favoritos",
      text: "Consulta los productos que guardaste como favoritos.",
      icon: "info",
    });
  };

  const handleConfiguracion = () => {
    Swal.fire({
      title: "Configuración de perfil",
      text: "Edita los datos de tu cuenta en AGRORED.",
      icon: "info",
    });
  };

  const handleCerrarSesion = () => {
    Swal.fire({
      title: "¿Cerrar sesión?",
      text: "Se cerrará tu sesión actual en AGRORED.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, salir",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = "/";
      }
    });
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav>
        <div className="Navbar">
          {/* Logo */}
          <a href="/" className="logo-link">
            <img
              src={logoLetras}
              alt="Logo AGRORED"
              className="imagen_logo"
            />
          </a>

          {/* Menú */}
          <a href="/registrar-productos">Productos</a>
          <a href="#noticias">Noticias</a>
          <a href="#mejoras">Mejoras</a>

          {/* Buscador */}
          <input
            type="search"
            placeholder="Buscar productos..."
            aria-label="Buscar productos"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {/* Botones */}
          <div className="botones">
            <a href="/iniciar-sesion">
              <input
                type="button"
                value="Iniciar"
                className="Iniciar"
              />
            </a>
            <a href="/registrarse">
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

      {/* ================= CONTENIDO ================= */}
      <main className="contenido">
        <div className="perfil">
          {/* Parte superior del perfil */}
          <div className="perfil-superior">
            {/* Foto de usuario */}
            <div className="foto-usuario">
              <i className="fa-solid fa-user"></i>
            </div>
            {/* Nombre */}
            <div className="nombre">
              {usuario.nombreVisible}
            </div>
          </div>

          {/* Parte inferior */}
          <div className="perfil-inferior">
            {/* Información del usuario */}
            <div className="informacion">
              <p>
                <strong>Nombre:</strong> {usuario.nombre}
              </p>
              <p>
                <strong>Correo:</strong> {usuario.correo}
              </p>
              <p>
                <strong>Teléfono:</strong> {usuario.telefono}
              </p>
              <p>
                <strong>Dirección:</strong> {usuario.direccion}
              </p>
              <p>
                <strong>Descripción:</strong> {usuario.descripcion}
              </p>
            </div>

            {/* ================= ACCIONES ================= */}
            <div className="acciones">
              {/* Ventas */}
              <button
                type="button"
                className="accion dinero"
                title="Ventas"
                aria-label="Ventas"
                onClick={handleVentas}
              >
                <i className="fa-solid fa-circle-dollar-to-slot"></i>
              </button>

              {/* Seguridad */}
              <button
                type="button"
                className="accion seguridad"
                title="Seguridad"
                aria-label="Seguridad"
                onClick={handleSeguridad}
              >
                <i className="fa-solid fa-shield-halved"></i>
              </button>

              {/* Carrito */}
              <button
                type="button"
                className="accion carrito"
                title="Carrito"
                aria-label="Carrito"
                onClick={handleCarrito}
              >
                <i className="fa-solid fa-cart-shopping"></i>
              </button>

              {/* Favoritos */}
              <button
                type="button"
                className="accion corazon"
                title="Favoritos"
                aria-label="Favoritos"
                onClick={handleFavoritos}
              >
                <i className="fa-solid fa-heart"></i>
              </button>

              {/* Configuración */}
              <button
                type="button"
                className="accion usuario"
                title="Configuración"
                aria-label="Configuración"
                onClick={handleConfiguracion}
              >
                <i className="fa-solid fa-user-gear"></i>
              </button>

              {/* Cerrar sesión */}
              <button
                type="button"
                className="accion salir"
                title="Cerrar sesión"
                aria-label="Cerrar sesión"
                onClick={handleCerrarSesion}
              >
                <i className="fa-solid fa-right-from-bracket"></i>
              </button>
            </div>
            {/* ================= FIN ACCIONES ================= */}
          </div>
        </div>
      </main>
      {/* ================= FIN CONTENIDO ================= */}

      {/* ================= FOOTER ================= */}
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
      {/* ================= FIN FOOTER ================= */}
    </>
  );
}