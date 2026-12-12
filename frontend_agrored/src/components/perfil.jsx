import { useState } from "react";
import Swal from "sweetalert2";
import "../css/perfil.css";
import logo from "../img/Logo_letras.png";
import { useNavegacion } from "../App";

export default function PerfilUsuario() {
  const { irA } = useNavegacion();
  const [busqueda, setBusqueda] = useState("");

  // Campos iniciales vacíos como en tu versión original (listos para llenar desde tu API o sesión)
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
      confirmButtonColor: "#16a34a",
    });
  };

  const handleSeguridad = () => {
    Swal.fire({
      title: "Seguridad",
      text: "Gestiona tu contraseña y la seguridad de tu cuenta.",
      icon: "info",
      confirmButtonColor: "#16a34a",
    });
  };

  const handleCarrito = () => {
    irA("carrito");
  };

  const handleFavoritos = () => {
    Swal.fire({
      title: "Favoritos",
      text: "Consulta los productos que guardaste como favoritos.",
      icon: "info",
      confirmButtonColor: "#16a34a",
    });
  };

  const handleConfiguracion = () => {
    Swal.fire({
      title: "Configuración de perfil",
      text: "Edita los datos de tu cuenta en AGRORED.",
      icon: "info",
      confirmButtonColor: "#16a34a",
    });
  };

  const handleCerrarSesion = () => {
    Swal.fire({
      title: "¿Cerrar sesión?",
      text: "Se cerrará tu sesión actual en AGRORED.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#4b5563",
      confirmButtonText: "Sí, salir",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        irA("inicio-sesion");
      }
    });
  };

  return (
    <>
      {/* ================= NAVBAR (ESTILO CARRITO) ================= */}
      <nav>
        <div className="Navbar">
          <a
            href="#sec-inicio"
            className="logo-link"
            onClick={(e) => {
              e.preventDefault();
              irA("inicio");
            }}
          >
            <img src={logo} alt="Logo AGRORED" className="imagen_logo" />
          </a>

          <a
            href="#sec-productos"
            onClick={(e) => {
              e.preventDefault();
              irA("productos");
            }}
          >
            Productos
          </a>
          <a
            href="#sec-categoria"
            onClick={(e) => {
              e.preventDefault();
              irA("categoria");
            }}
          >
            Categorías
          </a>
          <a
            href="#sec-carrito"
            onClick={(e) => {
              e.preventDefault();
              irA("carrito");
            }}
          >
            Carrito
          </a>

          <input
            type="search"
            placeholder="Arroz"
            aria-label="Buscar productos"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && busqueda.trim()) {
                irA("productos");
              }
            }}
          />

          <div className="botones">
            <a
              href="#sec-inicio-sesion"
              onClick={(e) => {
                e.preventDefault();
                irA("inicio-sesion");
              }}
            >
              <input type="button" value="Iniciar" className="Iniciar" />
            </a>
            <a
              href="#sec-registrarse"
              onClick={(e) => {
                e.preventDefault();
                irA("registrarse");
              }}
            >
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

      {/* ================= CONTENIDO CON DEGRADADO VERDE ================= */}
      <main className="contenido perfil-page">
        <div className="perfil">
          {/* Parte superior del perfil */}
          <div className="perfil-superior">
            <div className="foto-usuario">
              <i className="fa-solid fa-user"></i>
            </div>
            <div className="nombre">{usuario.nombreVisible}</div>
          </div>

          {/* Parte inferior */}
          <div className="perfil-inferior">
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
              <button
                type="button"
                className="accion dinero"
                title="Ventas"
                aria-label="Ventas"
                onClick={handleVentas}
              >
                <i className="fa-solid fa-circle-dollar-to-slot"></i>
              </button>

              <button
                type="button"
                className="accion seguridad"
                title="Seguridad"
                aria-label="Seguridad"
                onClick={handleSeguridad}
              >
                <i className="fa-solid fa-shield-halved"></i>
              </button>

              <button
                type="button"
                className="accion carrito"
                title="Carrito"
                aria-label="Carrito"
                onClick={handleCarrito}
              >
                <i className="fa-solid fa-cart-shopping"></i>
              </button>

              <button
                type="button"
                className="accion corazon"
                title="Favoritos"
                aria-label="Favoritos"
                onClick={handleFavoritos}
              >
                <i className="fa-solid fa-heart"></i>
              </button>

              <button
                type="button"
                className="accion usuario"
                title="Configuración"
                aria-label="Configuración"
                onClick={handleConfiguracion}
              >
                <i className="fa-solid fa-user-gear"></i>
              </button>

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

      {/* ================= FOOTER (ESTILO CARRITO) ================= */}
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
                <a
                  href="#sec-productos"
                  onClick={(e) => {
                    e.preventDefault();
                    irA("productos");
                  }}
                >
                  Productos
                </a>
              </li>
              <li>
                <a
                  href="#sec-categoria"
                  onClick={(e) => {
                    e.preventDefault();
                    irA("categoria");
                  }}
                >
                  Categorías
                </a>
              </li>
              <li>
                <a
                  href="#sec-carrito"
                  onClick={(e) => {
                    e.preventDefault();
                    irA("carrito");
                  }}
                >
                  Carrito
                </a>
              </li>
              <li>
                <a
                  href="#sec-envio"
                  onClick={(e) => {
                    e.preventDefault();
                    irA("envio");
                  }}
                >
                  Envío
                </a>
              </li>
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