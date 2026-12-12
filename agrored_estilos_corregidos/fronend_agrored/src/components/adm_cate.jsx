import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../css/adm_cate.css";
import logo from "../img/Logo_letras.png";

const API_BASE = "http://localhost/api_rest_agrored/categoria/categoria.php";
const API_ADMIN = `${API_BASE}?vista=admin`;

const IMAGENES_CATEGORIA = [
  "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=200",
  "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200",
  "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200",
  "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=200",
  "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=200",
];

const generarSlug = (texto = "") => {
  const limpio = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `/${limpio || "categoria"}`;
};

function AdmCate() {
  const [categorias, setCategorias] = useState([]);
  const [busquedaNavbar, setBusquedaNavbar] = useState("");
  const [busquedaTabla, setBusquedaTabla] = useState("");
  const [filtroTab, setFiltroTab] = useState("todas"); // "todas" | "principales" | "subcategorias"
  const [paginaActual, setPaginaActual] = useState(1);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // Estado del formulario/modal para Crear o Editar
  const [formAbierto, setFormAbierto] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [idManual, setIdManual] = useState("");
  const [nombre, setNombre] = useState("");
  const [tipo, setTipo] = useState("Categoría Principal");
  const [estado, setEstado] = useState("Activa");

  const cargarCategorias = async () => {
    setCargando(true);
    try {
      const res = await fetch(API_ADMIN);
      if (!res.ok) throw new Error("Error HTTP");
      const data = await res.json();
      const raw = Array.isArray(data)
        ? data
        : Array.isArray(data.categorias)
        ? data.categorias
        : [];

      const enriquecidas = raw.map((cat, idx) => {
        const tipoTexto = cat.tipo || "Categoría Principal";
        const esSub = tipoTexto.toLowerCase().includes("sub");
        return {
          id_categoria: cat.id_categoria ?? idx + 1,
          nombre: cat.nombre || `Categoría ${idx + 1}`,
          slug: generarSlug(cat.nombre || `categoria-${idx + 1}`),
          tipo: tipoTexto,
          esSubcategoria: esSub,
          productosCount: ((idx * 3 + 2) % 9) + 1,
          estado: idx === 4 ? "Inactiva" : "Activa",
          imagen: IMAGENES_CATEGORIA[idx % IMAGENES_CATEGORIA.length],
        };
      });

      setCategorias(enriquecidas);
    } catch {
      setMensaje(
        "No se pudo conectar con categoria.php. Revisa XAMPP/MySQL o la ruta del API."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarCategorias();
  }, []);

  const abrirNuevo = () => {
    setEditandoId(null);
    setIdManual("");
    setNombre("");
    setTipo("Categoría Principal");
    setEstado("Activa");
    setFormAbierto(true);
    setMensaje("");
  };

  const abrirEditar = (cat) => {
    setEditandoId(cat.id_categoria);
    setIdManual(String(cat.id_categoria));
    setNombre(cat.nombre);
    setTipo(cat.tipo || "Categoría Principal");
    setEstado(cat.estado || "Activa");
    setFormAbierto(true);
    setMensaje("");
  };

  const cerrarFormulario = () => {
    setFormAbierto(false);
    setEditandoId(null);
    setIdManual("");
    setNombre("");
    setTipo("Categoría Principal");
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!nombre.trim() || !tipo.trim()) {
      setMensaje("Completa el nombre y el tipo de la categoría.");
      return;
    }

    const esEdicion = Boolean(editandoId);
    const payload = esEdicion
      ? {
          id_categoria: Number(editandoId),
          tipo: tipo.trim(),
          nombre: nombre.trim(),
        }
      : {
          ...(idManual ? { id_categoria: Number(idManual) } : {}),
          tipo: tipo.trim(),
          nombre: nombre.trim(),
        };

    try {
      const res = await fetch(API_BASE, {
        method: esEdicion ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (res.ok && !data.error) {
        setMensaje(
          data.mensaje ||
            (esEdicion
              ? "Categoría actualizada correctamente."
              : "Categoría creada correctamente.")
        );
        cerrarFormulario();
        cargarCategorias();
      } else {
        setMensaje(data.error || data.mensaje || "No se pudo guardar.");
      }
    } catch {
      setMensaje("Error de conexión al guardar la categoría.");
    }
  };

  const handleEliminar = async (idCat) => {
    try {
      const res = await fetch(`${API_BASE}?accion=eliminar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_categoria: Number(idCat) }),
      });
      const data = await res.json();

      if (res.ok && !data.error) {
        setMensaje(data.exito || "Categoría eliminada correctamente.");
        cargarCategorias();
      } else {
        setMensaje(data.error || "No se pudo eliminar la categoría.");
      }
    } catch {
      setMensaje("Error de conexión al eliminar la categoría.");
    }
  };

  const totalTodas = categorias.length;
  const totalPrincipales = categorias.filter((c) => !c.esSubcategoria).length;
  const totalSubcategorias = categorias.filter((c) => c.esSubcategoria).length;

  const categoriasFiltradas = useMemo(() => {
    return categorias.filter((cat) => {
      if (filtroTab === "principales" && cat.esSubcategoria) return false;
      if (filtroTab === "subcategorias" && !cat.esSubcategoria) return false;

      const texto = (busquedaTabla || busquedaNavbar).trim().toLowerCase();
      if (!texto) return true;

      return (
        String(cat.nombre).toLowerCase().includes(texto) ||
        String(cat.tipo).toLowerCase().includes(texto) ||
        String(cat.slug).toLowerCase().includes(texto)
      );
    });
  }, [categorias, filtroTab, busquedaTabla, busquedaNavbar]);

  const porPagina = 5;
  const totalPaginas = Math.max(
    1,
    Math.ceil(categoriasFiltradas.length / porPagina)
  );
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const inicio = (paginaSegura - 1) * porPagina;
  const filasPagina = categoriasFiltradas.slice(inicio, inicio + porPagina);

  return (
    <div className="adm-cate-layout">
      {/* Navbar igual a MenuAdmin */}
      <nav>
        <div className="Navbar">
          <Link to="/" className="logo-link">
            <img src={logo} alt="AgroRed" className="imagen_logo" />
          </Link>
          <Link to="/articulos">Productos</Link>
          <a href="#noticias">Noticias</a>
          <a href="#mejoras">Mejoras</a>
          <input
            type="search"
            placeholder="Arroz"
            value={busquedaNavbar}
            onChange={(e) => {
              setBusquedaNavbar(e.target.value);
              setPaginaActual(1);
            }}
          />

          <div className="botones">
            <a href="#iniciar">
              <input type="button" value="Iniciar" className="Iniciar" />
            </a>
            <a href="#registrarse">
              <input type="button" value="Registrarse" className="Registrarse" />
            </a>
          </div>
        </div>
      </nav>

      {/* Cuerpo principal con degradado verde */}
      <main className="adm-main">
        <div className="adm-contenedor">
          <div className="adm-breadcrumb">
            <span>Admin</span>
            <span>&gt;</span>
            <strong>Categorías</strong>
          </div>

          {/* Tarjeta superior de encabezado */}
          <section className="adm-hero-card">
            <div>
              <h1>Administración de Categorías</h1>
              <p>
                Gestiona, crea, edita y organiza las categorías y subcategorías
                de AGRORED.
              </p>
            </div>
            <button
              type="button"
              className="adm-btn-nueva"
              onClick={abrirNuevo}
            >
              + Nueva Categoría
            </button>
          </section>

          {mensaje && <div className="adm-alerta">{mensaje}</div>}

          {/* Formulario desplegable para Crear / Editar */}
          {formAbierto && (
            <form className="adm-form-card" onSubmit={handleGuardar}>
              <div className="adm-form-titulo">
                <h2>
                  {editandoId
                    ? `Editar categoría #${editandoId}`
                    : "Registrar nueva categoría"}
                </h2>
                <button
                  type="button"
                  className="adm-btn-link-cerrar"
                  onClick={cerrarFormulario}
                >
                  Cerrar
                </button>
              </div>

              <div className="adm-form-grid">
                {!editandoId && (
                  <div className="adm-campo">
                    <label htmlFor="adm-id-cat">
                      ID Categoría (opcional si es autoincremental)
                    </label>
                    <input
                      id="adm-id-cat"
                      type="number"
                      min="1"
                      value={idManual}
                      onChange={(e) => setIdManual(e.target.value)}
                      placeholder="Ej. 10"
                    />
                  </div>
                )}

                <div className="adm-campo">
                  <label htmlFor="adm-nombre-cat">Nombre</label>
                  <input
                    id="adm-nombre-cat"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Frutas, Verduras, Cítricos"
                    required
                  />
                </div>

                <div className="adm-campo">
                  <label htmlFor="adm-tipo-cat">Tipo / Relación</label>
                  <select
                    id="adm-tipo-cat"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                  >
                    <option value="Categoría Principal">Categoría Principal</option>
                    <option value="Subcategoría de: Frutas">
                      Subcategoría de: Frutas
                    </option>
                    <option value="Subcategoría de: Verduras">
                      Subcategoría de: Verduras
                    </option>
                    <option value="Subcategoría de: Tubérculos">
                      Subcategoría de: Tubérculos
                    </option>
                  </select>
                </div>

                <div className="adm-campo">
                  <label htmlFor="adm-estado-cat">Estado</label>
                  <select
                    id="adm-estado-cat"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                  >
                    <option value="Activa">Activa</option>
                    <option value="Inactiva">Inactiva</option>
                  </select>
                </div>
              </div>

              <div className="adm-form-acciones">
                <button type="submit" className="adm-btn-guardar">
                  {editandoId ? "Guardar cambios" : "Crear categoría"}
                </button>
                <button
                  type="button"
                  className="adm-btn-cancelar"
                  onClick={cerrarFormulario}
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {/* Barra de pestañas de filtro + buscador de tabla */}
          <div className="adm-toolbar">
            <div className="adm-tabs">
              <button
                type="button"
                className={`adm-tab ${filtroTab === "todas" ? "activa" : ""}`}
                onClick={() => {
                  setFiltroTab("todas");
                  setPaginaActual(1);
                }}
              >
                Todas ({totalTodas})
              </button>
              <button
                type="button"
                className={`adm-tab ${
                  filtroTab === "principales" ? "activa" : ""
                }`}
                onClick={() => {
                  setFiltroTab("principales");
                  setPaginaActual(1);
                }}
              >
                Principales ({totalPrincipales})
              </button>
              <button
                type="button"
                className={`adm-tab ${
                  filtroTab === "subcategorias" ? "activa" : ""
                }`}
                onClick={() => {
                  setFiltroTab("subcategorias");
                  setPaginaActual(1);
                }}
              >
                Subcategorías ({totalSubcategorias})
              </button>
            </div>

            <input
              type="search"
              className="adm-buscador-tabla"
              placeholder="Buscar categoría..."
              value={busquedaTabla}
              onChange={(e) => {
                setBusquedaTabla(e.target.value);
                setPaginaActual(1);
              }}
            />
          </div>

          {/* Tabla de categorías */}
          <div className="adm-tabla-wrapper">
            <table className="adm-tabla">
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Tipo / Relación</th>
                  <th>Productos</th>
                  <th>Estado</th>
                  <th className="adm-th-acciones">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cargando ? (
                  <tr>
                    <td colSpan="6" className="adm-celda-centro">
                      Cargando categorías...
                    </td>
                  </tr>
                ) : filasPagina.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="adm-celda-centro">
                      No hay categorías para mostrar.
                    </td>
                  </tr>
                ) : (
                  filasPagina.map((cat) => (
                    <tr key={cat.id_categoria}>
                      <td>
                        <img
                          src={cat.imagen}
                          alt={cat.nombre}
                          className="adm-thumb"
                        />
                      </td>
                      <td>
                        <div className="adm-nombre-cat">{cat.nombre}</div>
                        <div className="adm-slug-cat">{cat.slug}</div>
                      </td>
                      <td>{cat.tipo}</td>
                      <td>{cat.productosCount} items</td>
                      <td>
                        <span
                          className={`adm-badge-estado ${
                            cat.estado === "Activa" ? "activa" : "inactiva"
                          }`}
                        >
                          ● {cat.estado}
                        </span>
                      </td>
                      <td>
                        <div className="adm-acciones-fila">
                          <button
                            type="button"
                            className="adm-btn-editar"
                            onClick={() => abrirEditar(cat)}
                          >
                            ✎ Editar
                          </button>
                          <button
                            type="button"
                            className="adm-btn-eliminar"
                            onClick={() => handleEliminar(cat.id_categoria)}
                          >
                            🗑 Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pie de tabla: conteo y paginación */}
          <div className="adm-paginacion-bar">
            <span className="adm-conteo-texto">
              Mostrando{" "}
              <strong>
                {categoriasFiltradas.length === 0 ? 0 : inicio + 1}–
                {Math.min(inicio + porPagina, categoriasFiltradas.length)}
              </strong>{" "}
              de <strong>{categoriasFiltradas.length}</strong> categorías
            </span>

            <div className="adm-paginacion-botones">
              <button
                type="button"
                disabled={paginaSegura <= 1}
                onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
              >
                &lt; Anterior
              </button>

              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                (num) => (
                  <button
                    key={num}
                    type="button"
                    className={paginaSegura === num ? "activa" : ""}
                    onClick={() => setPaginaActual(num)}
                  >
                    {num}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={paginaSegura >= totalPaginas}
                onClick={() =>
                  setPaginaActual((p) => Math.min(totalPaginas, p + 1))
                }
              >
                Siguiente &gt;
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer igual a MenuAdmin */}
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
              <li><a href="#">Productos</a></li>
              <li><a href="#">Noticias</a></li>
              <li><a href="#">Mejoras</a></li>
              <li><a href="#">Categorías</a></li>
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
          <p>&copy; 2026 AGRORED. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default AdmCate;