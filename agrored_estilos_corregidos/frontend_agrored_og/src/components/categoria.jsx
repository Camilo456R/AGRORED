import React, { useEffect, useMemo, useState } from "react";
import "../css/categoria.css";
import logo from "../img/Logo_letras.png";

const API_CATALOGO =
  "http://localhost/api_rest_agrored/categoria/categoria.php?vista=catalogo";
const TASA_USD_A_COP = 4200;

const CATEGORIAS_RESPALDO = [
  {
    id_categoria: 1,
    tipo: "Producto",
    nombre: "Frutas Frescas",
    descripcion:
      "Explora nuestra selección de frutas cosechadas en el campo, dulces y de temporada.",
    subcategorias: ["Cítricos", "Tropicales", "Manzanas y Peras"],
  },
  {
    id_categoria: 2,
    tipo: "Producto",
    nombre: "Tubérculos y Raíces",
    descripcion:
      "Papa, yuca, ñame y raíces seleccionadas directamente de productores locales.",
    subcategorias: ["Papas", "Yuca y Raíces", "Siembra y Guías"],
  },
  {
    id_categoria: 3,
    tipo: "Artículo",
    nombre: "Granos y Guías",
    descripcion:
      "Granos secos, cereales y guías prácticas para consumo y cultivo.",
    subcategorias: ["Arroz y Maíz", "Leguminosas", "Guías"],
  },
];

const ITEMS_RESPALDO = [
  {
    id: 1,
    id_categoria: 1,
    tipo: "Producto",
    titulo: "Manzana Roja de Huerta",
    descripcion:
      "Fruta crujiente y dulce cosechada en punto óptimo de maduración, ideal para consumo fresco o postres.",
    subcategoria: "Manzanas y Peras",
    productor: "Finca La Esperanza",
    disponibilidad: "En stock",
    envioRapido: true,
    precioUsd: 1.5,
    calificacion: "★★★★★",
    metaExtra: "Fresca · Kg",
    imagen: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400",
  },
  {
    id: 2,
    id_categoria: 1,
    tipo: "Artículo",
    titulo: "Guía: Cómo conservar frutas tropicales",
    descripcion:
      "Recomendaciones prácticas de temperatura, ventilación y empaque para prolongar la frescura de frutas tropicales sin perder sabor.",
    subcategoria: "Tropicales",
    productor: "AGRORED Campo",
    disponibilidad: "En stock",
    envioRapido: false,
    precioUsd: 0,
    calificacion: "★★★★☆",
    metaExtra: "Guía · 5 min",
    imagen: "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=400",
  },
  {
    id: 3,
    id_categoria: 1,
    tipo: "Producto",
    titulo: "Pera Verde Seleccionada",
    descripcion:
      "Peras jugosas seleccionadas a mano, perfectas para ensaladas, meriendas o venta al por menor.",
    subcategoria: "Manzanas y Peras",
    productor: "AgroBoyacá",
    disponibilidad: "En stock",
    envioRapido: true,
    precioUsd: 2.0,
    calificacion: "★★★★★",
    metaExtra: "Selección · Kg",
    imagen: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400",
  },
  {
    id: 4,
    id_categoria: 2,
    tipo: "Producto",
    titulo: "Papa Criolla Lavada",
    descripcion:
      "Papa criolla de piel dorada y textura harinosa, limpia y lista para cocción tradicional.",
    subcategoria: "Papas",
    productor: "Finca El Mirador",
    disponibilidad: "En stock",
    envioRapido: true,
    precioUsd: 2.4,
    calificacion: "★★★★★",
    metaExtra: "Bulto / Kg",
    imagen: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400",
  },
  {
    id: 5,
    id_categoria: 2,
    tipo: "Artículo",
    titulo: "Manejo de humedad en cultivos de papa",
    descripcion:
      "Aprende a identificar excesos de agua en el suelo, mejorar el drenaje y prevenir enfermedades radiculares en el cultivo.",
    subcategoria: "Siembra y Guías",
    productor: "AGRORED Técnico",
    disponibilidad: "En stock",
    envioRapido: false,
    precioUsd: 0,
    calificacion: "★★★★☆",
    metaExtra: "Artículo · 4 min",
    imagen: "https://images.unsplash.com/photo-1500937359314-90ad4a4e6482?w=400",
  },
  {
    id: 6,
    id_categoria: 3,
    tipo: "Producto",
    titulo: "Maíz Amarillo Seco",
    descripcion:
      "Grano seco de buena uniformidad, útil para molienda, concentrados o preparación de masas.",
    subcategoria: "Arroz y Maíz",
    productor: "Cosecha del Valle",
    disponibilidad: "En stock",
    envioRapido: true,
    precioUsd: 3.1,
    calificacion: "★★★★☆",
    metaExtra: "Granel · Kg",
    imagen: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400",
  },
];

function Categoria() {
  const [categorias, setCategorias] = useState(CATEGORIAS_RESPALDO);
  const [itemsCatalogo] = useState(ITEMS_RESPALDO);
  const [categoriaActivaId, setCategoriaActivaId] = useState(1);
  const [subcategoriaActiva, setSubcategoriaActiva] = useState("Todas");
  const [origenDatos, setOrigenDatos] = useState("respaldo");

  const [busqueda, setBusqueda] = useState("");
  const [moneda, setMoneda] = useState("COP");
  const [precioMaxUsd, setPrecioMaxUsd] = useState(10);
  const [productorSel, setProductorSel] = useState("");
  const [soloStock, setSoloStock] = useState(false);
  const [soloEnvioRapido, setSoloEnvioRapido] = useState(false);
  const [tiposSel, setTiposSel] = useState([]);
  const [orden, setOrden] = useState("destacados");
  const [vistaLista, setVistaLista] = useState(false);
  const [paginaActual, setPaginaActual] = useState(1);

  const [carritoConteo, setCarritoConteo] = useState(0);
  const [itemDetalle, setItemDetalle] = useState(null);
  const [aviso, setAviso] = useState("");

  const mostrarAviso = (texto) => {
    setAviso(texto);
    window.clearTimeout(window.__agroredAvisoTimer);
    window.__agroredAvisoTimer = window.setTimeout(() => {
      setAviso("");
    }, 3000);
  };

  useEffect(() => {
    let activo = true;

    const cargarDesdePhp = async () => {
      try {
        const res = await fetch(API_CATALOGO);
        if (!res.ok) return;
        const data = await res.json();
        const lista = Array.isArray(data)
          ? data
          : Array.isArray(data.categorias)
          ? data.categorias
          : [];

        if (!activo || lista.length === 0) return;

        const normalizadas = lista.map((cat, idx) => {
          const id = cat.id_categoria ?? idx + 1;
          const respaldo = CATEGORIAS_RESPALDO[idx % CATEGORIAS_RESPALDO.length];
          return {
            id_categoria: id,
            tipo: cat.tipo || respaldo.tipo,
            nombre: cat.nombre || `Categoría ${id}`,
            descripcion: `Explora nuestra selección de ${
              (cat.nombre || "productos").toLowerCase()
            } (${cat.tipo || "General"}) en AGRORED.`,
            subcategorias: respaldo.subcategorias,
          };
        });

        setCategorias(normalizadas);
        setCategoriaActivaId(normalizadas[0].id_categoria);
        setOrigenDatos("api");
      } catch {
        setOrigenDatos("respaldo");
      }
    };

    cargarDesdePhp();
    return () => {
      activo = false;
    };
  }, []);

  const categoriaActiva =
    categorias.find((c) => Number(c.id_categoria) === Number(categoriaActivaId)) ||
    categorias[0];

  const productoresDisponibles = useMemo(() => {
    return Array.from(new Set(itemsCatalogo.map((i) => i.productor)));
  }, [itemsCatalogo]);

  const toggleTipo = (tipo) => {
    setPaginaActual(1);
    setTiposSel((prev) =>
      prev.includes(tipo) ? prev.filter((t) => t !== tipo) : [...prev, tipo]
    );
  };

  const borrarFiltros = () => {
    setSubcategoriaActiva("Todas");
    setPrecioMaxUsd(10);
    setProductorSel("");
    setSoloStock(false);
    setSoloEnvioRapido(false);
    setTiposSel([]);
    setBusqueda("");
    setPaginaActual(1);
  };

  const formatearPrecio = (precioUsd) => {
    if (precioUsd <= 0) return "Gratuito";
    if (moneda === "COP") {
      return `$${Math.round(precioUsd * TASA_USD_A_COP).toLocaleString("es-CO")} COP`;
    }
    return `$${Number(precioUsd).toFixed(2)} USD`;
  };

  const itemsFiltrados = useMemo(() => {
    const indiceCat = categorias.findIndex(
      (c) => Number(c.id_categoria) === Number(categoriaActiva?.id_categoria)
    );
    const idCatLogico =
      indiceCat >= 0 ? (indiceCat % CATEGORIAS_RESPALDO.length) + 1 : 1;

    let resultado = itemsCatalogo.filter((item) => {
      const coincideCat =
        Number(item.id_categoria) === Number(categoriaActiva?.id_categoria) ||
        Number(item.id_categoria) === idCatLogico;
      const coincideSub =
        subcategoriaActiva === "Todas" || item.subcategoria === subcategoriaActiva;
      const coincidePrecio =
        item.tipo === "Artículo" || Number(item.precioUsd) <= Number(precioMaxUsd);
      const coincideProd = !productorSel || item.productor === productorSel;
      const coincideStock = !soloStock || item.disponibilidad === "En stock";
      const coincideEnvio = !soloEnvioRapido || Boolean(item.envioRapido);
      const coincideTipo = tiposSel.length === 0 || tiposSel.includes(item.tipo);
      const texto = busqueda.trim().toLowerCase();
      const coincideTexto =
        !texto ||
        item.titulo.toLowerCase().includes(texto) ||
        item.productor.toLowerCase().includes(texto) ||
        item.subcategoria.toLowerCase().includes(texto);

      return (
        coincideCat &&
        coincideSub &&
        coincidePrecio &&
        coincideProd &&
        coincideStock &&
        coincideEnvio &&
        coincideTipo &&
        coincideTexto
      );
    });

    if (orden === "menor-precio") {
      resultado = [...resultado].sort((a, b) => a.precioUsd - b.precioUsd);
    } else if (orden === "mayor-precio") {
      resultado = [...resultado].sort((a, b) => b.precioUsd - a.precioUsd);
    }

    return resultado;
  }, [
    categorias,
    itemsCatalogo,
    categoriaActiva,
    subcategoriaActiva,
    precioMaxUsd,
    productorSel,
    soloStock,
    soloEnvioRapido,
    tiposSel,
    busqueda,
    orden,
  ]);

  const porPagina = 6;
  const totalPaginas = Math.max(1, Math.ceil(itemsFiltrados.length / porPagina));
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const inicio = (paginaSegura - 1) * porPagina;
  const itemsPagina = itemsFiltrados.slice(inicio, inicio + porPagina);

  const agregarAlCarrito = (item) => {
    setCarritoConteo((c) => c + 1);
    mostrarAviso(`Añadido al carrito: ${item.titulo}`);
  };

  return (
    <div className="categoria-layout">
      <nav>
        <div className="Navbar">
          <a href="/templates/index.html" className="logo-link">
            <img src={logo} alt="Logo AGRORED" className="imagen_logo" />
          </a>
          <a href="#productos">Productos</a>
          <a href="#noticias">Noticias</a>
          <a href="#mejoras">Mejoras</a>
          <input
            type="search"
            placeholder="Buscar productos, categorías o guías..."
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPaginaActual(1);
            }}
          />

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

      <main className="cat-page">
        <div className="cat-container">
          {aviso && <div className="cat-aviso-flotante">{aviso}</div>}

          <div className="cat-topbar">
            <div className="cat-breadcrumb">
              <a href="/templates/index.html">Inicio</a>
              <span>&gt;</span>
              <span>Categoría</span>
              {categoriaActiva && (
                <>
                  <span>&gt;</span>
                  <strong>{categoriaActiva.nombre}</strong>
                </>
              )}
            </div>

            <div className="cat-topbar-acciones">
              <span className="cat-carrito-badge">
                {origenDatos === "api" ? "BD: Conectada" : "BD: Respaldo local"}
              </span>
              <select
                className="cat-moneda-select"
                value={moneda}
                onChange={(e) => setMoneda(e.target.value)}
                aria-label="Moneda"
              >
                <option value="COP">COP</option>
                <option value="USD">USD</option>
              </select>
              <span className="cat-carrito-badge">
                Carrito ({carritoConteo})
              </span>
            </div>
          </div>

          <section className="cat-banner">
            <div>
              <h1>{categoriaActiva?.nombre || "Categoría"}</h1>
              <p>{categoriaActiva?.descripcion}</p>
            </div>
          </section>

          <div className="cat-pills-row">
            {categorias.map((cat) => (
              <button
                key={cat.id_categoria}
                type="button"
                className={`cat-pill cat-pill-cat ${
                  Number(cat.id_categoria) === Number(categoriaActiva?.id_categoria)
                    ? "activa"
                    : ""
                }`}
                onClick={() => {
                  setCategoriaActivaId(cat.id_categoria);
                  setSubcategoriaActiva("Todas");
                  setPaginaActual(1);
                }}
              >
                {cat.nombre}
              </button>
            ))}
          </div>

          <div className="cat-pills-row cat-subpills-row">
            <button
              type="button"
              className={`cat-pill ${subcategoriaActiva === "Todas" ? "activa" : ""}`}
              onClick={() => {
                setSubcategoriaActiva("Todas");
                setPaginaActual(1);
              }}
            >
              Ver todas
            </button>
            {(categoriaActiva?.subcategorias || []).map((sub) => (
              <button
                key={sub}
                type="button"
                className={`cat-pill ${subcategoriaActiva === sub ? "activa" : ""}`}
                onClick={() => {
                  setSubcategoriaActiva(sub);
                  setPaginaActual(1);
                }}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="cat-main-grid">
            <aside className="cat-filtros">
              <div className="cat-filtros-header">
                <h2>Filtros</h2>
                <button
                  type="button"
                  className="cat-borrar-todo"
                  onClick={borrarFiltros}
                >
                  Borrar todo
                </button>
              </div>

              <div className="cat-filtro-grupo">
                <label htmlFor="rango-precio">
                  Precio máximo: <strong>{formatearPrecio(precioMaxUsd)}</strong>
                </label>
                <input
                  id="rango-precio"
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={precioMaxUsd}
                  onChange={(e) => {
                    setPrecioMaxUsd(Number(e.target.value));
                    setPaginaActual(1);
                  }}
                />
              </div>

              <div className="cat-filtro-grupo">
                <h3>Productor / Marca</h3>
                <select
                  value={productorSel}
                  onChange={(e) => {
                    setProductorSel(e.target.value);
                    setPaginaActual(1);
                  }}
                >
                  <option value="">Todos los productores</option>
                  {productoresDisponibles.map((prod) => (
                    <option key={prod} value={prod}>
                      {prod}
                    </option>
                  ))}
                </select>
              </div>

              <div className="cat-filtro-grupo">
                <h3>Disponibilidad</h3>
                <label className="cat-check">
                  <input
                    type="checkbox"
                    checked={soloStock}
                    onChange={(e) => {
                      setSoloStock(e.target.checked);
                      setPaginaActual(1);
                    }}
                  />
                  <span>En stock</span>
                </label>
                <label className="cat-check">
                  <input
                    type="checkbox"
                    checked={soloEnvioRapido}
                    onChange={(e) => {
                      setSoloEnvioRapido(e.target.checked);
                      setPaginaActual(1);
                    }}
                  />
                  <span>Envío rápido</span>
                </label>
              </div>

              <div className="cat-filtro-grupo">
                <h3>Tipo</h3>
                <label className="cat-check">
                  <input
                    type="checkbox"
                    checked={tiposSel.includes("Producto")}
                    onChange={() => toggleTipo("Producto")}
                  />
                  <span>Productos</span>
                </label>
                <label className="cat-check">
                  <input
                    type="checkbox"
                    checked={tiposSel.includes("Artículo")}
                    onChange={() => toggleTipo("Artículo")}
                  />
                  <span>Guías y Tutoriales</span>
                </label>
              </div>
            </aside>

            <section className="cat-resultados-col">
              <div className="cat-barra-resultados">
                <p className="cat-conteo">
                  Mostrando <strong>{itemsPagina.length}</strong> de{" "}
                  <strong>{itemsFiltrados.length}</strong> resultados
                </p>

                <div className="cat-orden-controles">
                  <select
                    value={orden}
                    onChange={(e) => setOrden(e.target.value)}
                    aria-label="Ordenar por"
                  >
                    <option value="destacados">Ordenar por: Destacados</option>
                    <option value="menor-precio">Precio: Menor a mayor</option>
                    <option value="mayor-precio">Precio: Mayor a menor</option>
                  </select>

                  <div className="cat-vista-toggle">
                    <button
                      type="button"
                      className={!vistaLista ? "activa" : ""}
                      onClick={() => setVistaLista(false)}
                      aria-label="Vista cuadrícula"
                    >
                      ▦
                    </button>
                    <button
                      type="button"
                      className={vistaLista ? "activa" : ""}
                      onClick={() => setVistaLista(true)}
                      aria-label="Vista lista"
                    >
                      ☰
                    </button>
                  </div>
                </div>
              </div>

              {itemsPagina.length === 0 ? (
                <div className="cat-vacio">
                  <p>No encontramos resultados con los filtros actuales.</p>
                  <button
                    type="button"
                    className="btn-guardar"
                    onClick={borrarFiltros}
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                <div className={`cat-grid ${vistaLista ? "lista" : ""}`}>
                  {itemsPagina.map((item) => (
                    <article className="cat-tarjeta" key={item.id}>
                      <div className="cat-tarjeta-img">
                        <span className="cat-etiqueta-tipo">{item.tipo}</span>
                        <img src={item.imagen} alt={item.titulo} />
                      </div>

                      <div className="cat-tarjeta-body">
                        <h3>{item.titulo}</h3>
                        <p className="cat-productor">{item.productor}</p>
                        <div className="cat-rating-row">
                          <span className="cat-estrellas">{item.calificacion}</span>
                          <span className="cat-meta-extra">{item.metaExtra}</span>
                        </div>

                        <div className="cat-tarjeta-footer">
                          <strong className="cat-precio">
                            {formatearPrecio(item.precioUsd)}
                          </strong>
                          <div className="cat-tarjeta-botones">
                            <button
                              type="button"
                              className="cat-btn-accion secundario"
                              onClick={() => setItemDetalle(item)}
                            >
                              Ver detalle
                            </button>
                            {item.tipo === "Producto" && (
                              <button
                                type="button"
                                className="cat-btn-accion primario"
                                onClick={() => agregarAlCarrito(item)}
                              >
                                Añadir
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              <div className="cat-paginacion">
                <button
                  type="button"
                  disabled={paginaSegura <= 1}
                  onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
                >
                  ◀ Anterior
                </button>

                {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map(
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
                  Siguiente ▶
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>

      {itemDetalle && (
        <div
          className="cat-modal-backdrop"
          onClick={() => setItemDetalle(null)}
        >
          <div
            className="cat-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cat-modal-cerrar"
              onClick={() => setItemDetalle(null)}
              aria-label="Cerrar detalle"
            >
              ✕
            </button>

            <img
              src={itemDetalle.imagen}
              alt={itemDetalle.titulo}
              className="cat-modal-img"
            />

            <div className="cat-modal-info">
              <span className="cat-modal-tag">{itemDetalle.tipo}</span>
              <h2>{itemDetalle.titulo}</h2>
              <p className="cat-modal-desc">{itemDetalle.descripcion}</p>

              <ul className="cat-modal-datos">
                <li>
                  <strong>Productor:</strong> {itemDetalle.productor}
                </li>
                <li>
                  <strong>Subcategoría:</strong> {itemDetalle.subcategoria}
                </li>
                <li>
                  <strong>Disponibilidad:</strong> {itemDetalle.disponibilidad}
                </li>
                <li>
                  <strong>Envío rápido:</strong>{" "}
                  {itemDetalle.envioRapido ? "Sí" : "No aplica"}
                </li>
                <li>
                  <strong>Presentación / lectura:</strong> {itemDetalle.metaExtra}
                </li>
              </ul>

              <div className="cat-modal-pie">
                <strong className="cat-precio">
                  {formatearPrecio(itemDetalle.precioUsd)}
                </strong>
                {itemDetalle.tipo === "Producto" && (
                  <button
                    type="button"
                    className="cat-btn-accion primario"
                    onClick={() => {
                      agregarAlCarrito(itemDetalle);
                      setItemDetalle(null);
                    }}
                  >
                    Añadir al carrito
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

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
                <a href="#productos">Productos</a>
              </li>
              <li>
                <a href="#noticias">Noticias</a>
              </li>
              <li>
                <a href="#mejoras">Mejoras</a>
              </li>
              <li>
                <a href="#categorias">Categorías</a>
              </li>
            </ul>
          </div>

          <div className="columna-footer">
            <h4>Soporte</h4>
            <ul>
              <li>
                <a href="#faq">Preguntas Frecuentes</a>
              </li>
              <li>
                <a href="#terminos">Términos y Condiciones</a>
              </li>
              <li>
                <a href="#privacidad">Política de Privacidad</a>
              </li>
              <li>
                <a href="#contacto">Contacto</a>
              </li>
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

export default Categoria;