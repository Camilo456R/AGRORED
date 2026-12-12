import React, { useState } from "react";
import Swal from "sweetalert2";
import "../css/registrarse.css";

import logoLetras from "../img/Logo_letras.png";
import logoIcono from "../img/Logo.png";

function Registrarse() {
  const [enviando, setEnviando] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);

  // FUNCIÓN PARA VALIDAR Y ENVIAR EL FORMULARIO A PHP
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const datos = new FormData(form);

    // Obtener datos
    const P_nombre = datos.get("P_nombre")?.trim();
    const S_nombre = datos.get("S_nombre")?.trim() || "";
    const P_apellido = datos.get("P_apellido")?.trim();
    const S_apellido = datos.get("S_apellido")?.trim() || "";

    const correo = datos.get("correo")?.trim();
    const celular = datos.get("celular")?.trim();
    const contrasena = datos.get("contrasena");
    const tip_documento = datos.get("tip_documento");
    const numero_documento = datos.get("numero_documento")?.trim();
    const rol = datos.get("rol");
    const direccion = datos.get("direccion")?.trim();
    const departamento = datos.get("departamento")?.trim();
    const municipio = datos.get("municipio")?.trim();
    const codigo_postal = datos.get("codigo_postal")?.trim() || "";

    // VALIDAR CAMPOS OBLIGATORIOS
    if (
      !P_nombre ||
      !P_apellido ||
      !correo ||
      !celular ||
      !contrasena ||
      !tip_documento ||
      !numero_documento ||
      !rol ||
      !direccion ||
      !departamento ||
      !municipio
    ) {
      Swal.fire({
        title: "Ingresa todos los campos obligatorios",
        icon: "error",
      });
      return;
    }

    // VALIDAR CONTRASEÑA
    if (contrasena.length < 8) {
      Swal.fire({
        title: "Contraseña muy corta",
        text: "La contraseña debe tener al menos 8 caracteres.",
        icon: "warning",
      });
      return;
    }

    // Objeto con las claves exactas de la tabla `usuario`
    const nuevoUsuario = {
      P_nombre,
      S_nombre,
      P_apellido,
      S_apellido,
      correo,
      celular,
      contrasena,
      tip_documento,
      numero_documento,
      rol,
      direccion,
      departamento,
      municipio,
      codigo_postal,
    };

    setEnviando(true);


  /*Modificacion para implantar lo del codigo de verificacion*/ 
    try {
      const respCodigo = await fetch(
        "http://localhost/api_rest_agrored/php/enviar_codigo.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(nuevoUsuario),
        });
        const datosCodigo = await respCodigo.json();

      if (!respCodigo.ok || !datosCodigo.token_verificacion) {
        throw new Error(
          datosCodigo.error || "No se pudo enviar el código de verificación"
        );
      }

      // 2. Pedir el código en un SweetAlert
      const { value: codigoIngresado, isConfirmed } = await Swal.fire({
        title: "Verifica tu correo",
        text: `Enviamos un código de 6 caracteres a ${correo}. Escríbelo para completar tu registro:`,
        input: "text",
        inputPlaceholder: "Ej. A1B2C3",
        inputAttributes: {
          maxlength: 6,
          autocapitalize: "characters",
          style: "text-align: center; text-transform: uppercase; letter-spacing: 3px;",
        },
        showCancelButton: true,
        confirmButtonText: "Verificar y registrar",
        cancelButtonText: "Cancelar",
        allowOutsideClick: false,
        inputValidator: (valor) => {
          if (!valor || !valor.trim()) {
            return "Debes ingresar el código de verificación";
          }
        },
      });

      // Si cancela o cierra el alert, NO se registra nada en la BD
      if (!isConfirmed || !codigoIngresado) {
        Swal.fire({
          title: "Registro cancelado",
          text: "No se guardó tu cuenta porque no se completó la verificación.",
          icon: "info",
        });
        return;
      }

      // 3. Registrar en usuario.php solo si se ingresó un código
      const respRegistro = await fetch(
        "http://localhost/api_rest_agrored/php/usuario.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...nuevoUsuario,
            codigo_verificacion: codigoIngresado.trim(),
            token_verificacion: datosCodigo.token_verificacion,
          }),
        }
      );

      const resultadoRegistro = await respRegistro.json();

      if (!respRegistro.ok) {
        throw new Error(
          resultadoRegistro.error ||
            resultadoRegistro.mensaje ||
            "Error al registrar el usuario"
        );
      }

      await Swal.fire({
        title: `¡Bienvenido ${P_nombre}!`,
        text: resultadoRegistro.mensaje || "Tu registro se completó correctamente.",
        icon: "success",
        allowOutsideClick: false,
      });


      form.reset();
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        title: "No fue posible completar el registro",
        text: error.message,
        icon: "error",
      });
    } finally {
      setEnviando(false);
    }
  };

  /*Fin de la Modificacion para implantar lo del codigo de verificacion*/ 

  /* 
      // Ajusta el nombre del archivo .php si en tu carpeta se llama distinto (ej. usuario.php o registro.php)
      const respuesta = await fetch(
        "http://localhost/api_rest_agrored/php/usuario.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(nuevoUsuario),
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.error || resultado.mensaje || "Error al registrar el usuario"
        );
      }

      Swal.fire({
        title: `¡Bienvenido ${P_nombre}!`,
        text: resultado.mensaje || "Tu registro se completó correctamente.",
        icon: "success",
        allowOutsideClick: false,
      }).then(() => {
        form.reset();
      });
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        title: "No fue posible completar el registro",
        text: error.message,
        icon: "error",
      });
    } finally {
      setEnviando(false);
    }
  };
*/



  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="Navbar">
        <a href="/" className="logo-link">
          <img
            src={logoLetras}
            alt="Logo AgroRed"
            className="imagen_logo"
          />
        </a>

        <a href="/productos">Productos</a>
        <a href="/noticias">Noticias</a>
        <a href="/mejoras">Mejoras</a>

        <input type="search" placeholder="Arroz" />

        <div className="botones">
          <a href="/iniciar-sesion">
            <input type="button" value="Iniciar" className="Iniciar" />
          </a>

          <a href="/registrarse">
            <input type="button" value="Registrarse" className="Registrarse" />
          </a>
        </div>
      </nav>

      {/* ================= REGISTRO ================= */}
      <div className="register-container">
        {/* IMAGEN LATERAL */}
        <div className="register-image">
          <img
            src="https://images.pexels.com/photos/1267325/pexels-photo-1267325.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Transporte y distribución agrícola"
          />

          <div className="image-overlay">
            <h2>
              Cosechamos
              <br />
              Oportunidades
              <br />
              Para Todos.
            </h2>
          </div>
        </div>

        {/* ================= FORMULARIO ================= */}
        <div className="register-form-section">
          <div className="logo-reg">
            <img src={logoIcono} alt="AgroRed" height="30" />
            <div>
              AGRO<span>RED</span>
            </div>
          </div>

          <h3>Crear cuenta</h3>
          <p className="subtitle">
            Únete a la red que conecta el campo con la ciudad.
          </p>

          <form onSubmit={handleSubmit}>
            {/* PRIMER NOMBRE */}
            <div className="input-group">
              <label>Primer Nombre</label>
              <input
                type="text"
                name="P_nombre"
                placeholder="Escribe tu primer nombre"
                maxLength="30"
                required
              />
            </div>

            {/* SEGUNDO NOMBRE */}
            <div className="input-group">
              <label>Segundo Nombre</label>
              <input
                type="text"
                name="S_nombre"
                placeholder="Escribe tu segundo nombre"
                maxLength="30"
              />
            </div>

            {/* PRIMER APELLIDO */}
            <div className="input-group">
              <label>Primer Apellido</label>
              <input
                type="text"
                name="P_apellido"
                placeholder="Escribe tu primer apellido"
                maxLength="30"
                required
              />
            </div>

            {/* SEGUNDO APELLIDO */}
            <div className="input-group">
              <label>Segundo Apellido</label>
              <input
                type="text"
                name="S_apellido"
                placeholder="Escribe tu segundo apellido"
                maxLength="30"
              />
            </div>

            {/* CORREO ELECTRÓNICO */}
            <div className="input-group">
              <label>Correo Electrónico</label>
              <input
                type="email"
                name="correo"
                placeholder="ejemplo@correo.com"
                maxLength="40"
                required
              />
            </div>

            {/* CELULAR */}
            <div className="input-group">
              <label>Número de Celular</label>
              <input
                type="tel"
                name="celular"
                placeholder="3000000000"
                maxLength="15"
                required
              />
            </div>

            {/* CONTRASEÑA */}
            <div className="input-group full-width password-wrapper">
              <label>Contraseña</label>
              <input
                type={mostrarPassword ? "text" : "password"}
                name="contrasena"
                placeholder="Mínimo 8 caracteres"
                minLength="8"
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setMostrarPassword(!mostrarPassword)}
              >
                {mostrarPassword ? "Ocultar" : "Mostrar"}
              </button>
            </div>

            {/* TIPO DE DOCUMENTO (name ajustado a tip_documento) */}
            <div className="input-group">
              <label>Tipo de Documento</label>
              <select name="tip_documento" required defaultValue="">
                <option value="" disabled>
                  Selecciona tu documento
                </option>
                <option value="CC">Cédula de Ciudadanía</option>
                <option value="CE">Cédula de Extranjería</option>
                <option value="NIT">NIT</option>
              </select>
            </div>

            {/* NÚMERO DE DOCUMENTO */}
            <div className="input-group">
              <label>Número de Documento</label>
              <input
                type="text"
                name="numero_documento"
                placeholder="Número de documento"
                maxLength="15"
                required
              />
            </div>

            {/* ROL */}
            <div className="input-group full-width">
              <label>¿Cuál es tu perfil?</label>
              <select name="rol" required defaultValue="">
                <option value="" disabled>
                  Selecciona tu perfil
                </option>
                <option value="comprador">Comprador</option>
                <option value="vendedor">Productor / Vendedor</option>
              </select>
            </div>

            {/* DIRECCIÓN */}
            <div className="input-group full-width">
              <label>Dirección</label>
              <input
                type="text"
                name="direccion"
                placeholder="Calle, carrera, número..."
                maxLength="40"
                required
              />
            </div>

            {/* DEPARTAMENTO */}
            <div className="input-group">
              <label>Departamento</label>
              <input
                type="text"
                name="departamento"
                placeholder="Departamento"
                maxLength="40"
                required
              />
            </div>

            {/* MUNICIPIO */}
            <div className="input-group">
              <label>Municipio</label>
              <input
                type="text"
                name="municipio"
                placeholder="Ciudad o municipio"
                maxLength="40"
                required
              />
            </div>

            {/* CÓDIGO POSTAL */}
            <div className="input-group full-width">
              <label>Código Postal</label>
              <input
                type="text"
                name="codigo_postal"
                placeholder="Código postal (opcional)"
                maxLength="40"
              />
            </div>

            {/* BOTÓN REGISTRARSE */}
            <button
              type="submit"
              className="btn-register"
              disabled={enviando}
            >
              {enviando ? "Registrando..." : "Completar registro"}
            </button>
          </form>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="pie-pagina">
        <div className="contenedor-footer">
          <div className="columna-footer">
            <h3>AGRORED</h3>
            <p>
              Conectando el campo con tu mesa. Compra y vende productos
              agrícolas de la mejor calidad.
            </p>
          </div>

          <div className="columna-footer">
            <h4>Navegación</h4>
            <ul>
              <li><a href="/productos">Productos</a></li>
              <li><a href="/noticias">Noticias</a></li>
              <li><a href="/mejoras">Mejoras</a></li>
            </ul>
          </div>

          <div className="columna-footer">
            <h4>Soporte</h4>
            <ul>
              <li><a href="#">Preguntas Frecuentes</a></li>
              <li><a href="#">Términos y Condiciones</a></li>
              <li><a href="#">Política de Privacidad</a></li>
              <li><a href="#">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div className="copyright-footer">
          <p>© 2026 AGRORED. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}

export default Registrarse;