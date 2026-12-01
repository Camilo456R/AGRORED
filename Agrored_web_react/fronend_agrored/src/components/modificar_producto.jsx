import { useEffect, useState } from "react";
import Swal from "sweetalert2";
//import "../assets/css/modificar.css"; // Ajusta la ruta según tu carpeta
const logoLetras = "";

export default function ModificarProducto() {
  const [busqueda, setBusqueda] = useState("");
  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
  });
  const [imagenArchivo, setImagenArchivo] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [errores, setErrores] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
    imagen: "",
  });

  // Limpia la URL temporal de vista previa cuando cambia o se desmonta el componente
  useEffect(() => {
    if (!imagenArchivo) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(imagenArchivo);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imagenArchivo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrores((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleImagenChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const tiposPermitidos = [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/gif",
    ];

    if (!tiposPermitidos.includes(file.type)) {
      setImagenArchivo(null);
      setErrores((prev) => ({
        ...prev,
        imagen: "Solo se permiten imágenes PNG, JPG, WEBP o GIF.",
      }));
      return;
    }

    setImagenArchivo(file);
    setErrores((prev) => ({
      ...prev,
      imagen: "",
    }));
  };

  const validarFormulario = () => {
    const nuevosErrores = {
      nombre: "",
      precio: "",
      descripcion: "",
      imagen: "",
    };
    let esValido = true;

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = "El nombre del producto es obligatorio.";
      esValido = false;
    }

    const precioLimpio = Number(formData.precio.replace(",", "."));
    if (!formData.precio.trim() || Number.isNaN(precioLimpio) || precioLimpio <= 0) {
      nuevosErrores.precio = "Ingresa un precio válido mayor que 0.";
      esValido = false;
    }

    if (!formData.descripcion.trim()) {
      nuevosErrores.descripcion = "La descripción es obligatoria.";
      esValido = false;
    }

    setErrores(nuevosErrores);
    return esValido;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) {
      Swal.fire({
        title: "Revisa el formulario",
        text: "Hay campos obligatorios o datos por corregir.",
        icon: "warning",
      });
      return;
    }

    // Si necesitas enviarlo a un backend en PHP/API, usa FormData:
    // const payload = new FormData();
    // payload.append("nombre", formData.nombre.trim());
    // payload.append("precio", formData.precio.trim());
    // payload.append("descripcion", formData.descripcion.trim());
    // if (imagenArchivo) payload.append("imagen", imagenArchivo);

    Swal.fire({
      title: "Producto guardado",
      text: `Se procesó "${formData.nombre.trim()}" correctamente.`,
      icon: "success",
    });
  };

  return (
    <>
      {/* Navbar */}
      <nav>
        <div className="Navbar">
          <a href="/" className="logo-link">
            <img
              src={logoLetras}
              alt="AgroRed"
              width="30%"
              className="imagen_logo"
            />
          </a>
          <a href="/productos">Productos</a>
          <a href="/noticias">Noticias</a>
          <a href="/mejoras">Mejoras</a>
          <input
            type="search"
            placeholder="Buscar..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="botones">
            <a href="/iniciar-sesion">
              <input type="button" value="Iniciar" className="Iniciar" />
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

      {/* Formulario */}
      <div className="form-wrapper">
        <div className="card">
          <img
            src={logoLetras}
            alt="AgroRed"
            className="logo"
            width="50%"
          />
          <h1>Modificar Producto</h1>

          <form id="form-producto" noValidate onSubmit={handleSubmit}>
            <input
              type="text"
              id="nombre"
              name="nombre"
              className="field"
              placeholder="Nombre del Producto:"
              value={formData.nombre}
              onChange={handleChange}
            />
            {errores.nombre && (
              <span className="error" id="error-nombre">
                {errores.nombre}
              </span>
            )}

            <input
              type="text"
              id="precio"
              name="precio"
              className="field"
              placeholder="Precio:"
              value={formData.precio}
              onChange={handleChange}
            />
            {errores.precio && (
              <span className="error" id="error-precio">
                {errores.precio}
              </span>
            )}

            <textarea
              id="descripcion"
              name="descripcion"
              className="field"
              placeholder="Descripción:"
              value={formData.descripcion}
              onChange={handleChange}
            />
            {errores.descripcion && (
              <span className="error" id="error-descripcion">
                {errores.descripcion}
              </span>
            )}

            <label
              className="campo-imagen"
              htmlFor="imagen"
              id="dropzone-imagen"
            >
              <input
                type="file"
                id="imagen"
                name="imagen"
                accept="image/png, image/jpeg, image/webp, image/gif"
                hidden
                onChange={handleImagenChange}
              />
              {previewUrl && (
                <img
                  src={previewUrl}
                  id="preview-imagen"
                  className="preview-imagen"
                  alt="Vista previa"
                />
              )}
              <span className="texto-dropzone" id="texto-dropzone">
                {imagenArchivo
                  ? `Archivo seleccionado: ${imagenArchivo.name}`
                  : "Imagen: haz clic para seleccionar un archivo"}
              </span>
            </label>
            {errores.imagen && (
              <span className="error" id="error-imagen">
                {errores.imagen}
              </span>
            )}

            <button type="submit" className="crear">
              Crear
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="pie-pagina">
        <div className="contenedor-footer">
          <div className="columna-footer">
            <div className="logo">
              AGRO<span className="red">RED</span>
            </div>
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