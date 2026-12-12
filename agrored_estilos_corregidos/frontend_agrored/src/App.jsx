import { createContext, useContext, useEffect, useState } from "react";
import "./App.css";

import Inicio from "./components/inicio.jsx";
import Productos from "./components/productos.jsx";
import Categoria from "./components/categoria.jsx";
import Carrito from "./components/carrito.jsx";
import Pago from "./components/pago.jsx";
import Envio from "./components/envio.jsx";
import InicioSesion from "./components/inicio_sesion.jsx";
import Registrarse from "./components/registrase.jsx";
import Perfil from "./components/perfil.jsx";
import MenuAdmin from "./components/menu_admin.jsx";
import AdmCate from "./components/adm_cate.jsx";
import RegistrarProducto from "./components/registrar_productos.jsx";
import ModificarProducto from "./components/modificar_producto.jsx";
import EliminarProductos from "./components/eliminarproductos.jsx";

export const NavegacionContext = createContext({
  vista: "inicio",
  irA: () => {},
});

export function useNavegacion() {
  return useContext(NavegacionContext);
}

const PARTES_USUARIO = [
  { clave: "inicio", etiqueta: "Inicio", componente: Inicio },
  { clave: "productos", etiqueta: "Productos", componente: Productos },
  { clave: "categoria", etiqueta: "Categorías", componente: Categoria },
  { clave: "carrito", etiqueta: "Carrito", componente: Carrito },
  { clave: "pago", etiqueta: "Pago", componente: Pago },
  { clave: "envio", etiqueta: "Envío", componente: Envio },
  { clave: "inicio-sesion", etiqueta: "Iniciar Sesión", componente: InicioSesion },
  { clave: "registrarse", etiqueta: "Registrarse", componente: Registrarse },
  { clave: "perfil", etiqueta: "Perfil", componente: Perfil },
];

const PARTES_ADMIN = [
  { clave: "menu-admin", etiqueta: "Menú Admin", componente: MenuAdmin },
  { clave: "adm-cate", etiqueta: "Admin Categorías", componente: AdmCate },
  { clave: "registrar-producto", etiqueta: "Registrar Producto", componente: RegistrarProducto },
  { clave: "modificar-producto", etiqueta: "Modificar Producto", componente: ModificarProducto },
  { clave: "eliminar-productos", etiqueta: "Eliminar Productos", componente: EliminarProductos },
];

const TODAS_LAS_PARTES = [...PARTES_USUARIO, ...PARTES_ADMIN].reduce(
  (acc, parte) => {
    acc[parte.clave] = parte;
    return acc;
  },
  {}
);

function obtenerParteInicial() {
  const hash = window.location.hash.replace("#", "").toLowerCase().trim();
  if (hash && TODAS_LAS_PARTES[hash]) return hash;
  return "inicio";
}

export default function App() {
  const [parteActiva, setParteActiva] = useState(obtenerParteInicial);

  const irA = (nuevaParte) => {
    const clave = String(nuevaParte || "")
      .replace(/^#/, "")
      .toLowerCase()
      .trim();

    if (TODAS_LAS_PARTES[clave]) {
      setParteActiva(clave);
      window.history.replaceState(null, "", `#${clave}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const alCambiarHash = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase().trim();
      if (hash && TODAS_LAS_PARTES[hash]) {
        setParteActiva(hash);
      }
    };
    window.addEventListener("hashchange", alCambiarHash);
    return () => window.removeEventListener("hashchange", alCambiarHash);
  }, []);

  const parteActual = TODAS_LAS_PARTES[parteActiva] || TODAS_LAS_PARTES.inicio;
  const ComponenteActual = parteActual.componente;

  const estiloBoton = (activa, esAdmin = false) => ({
    padding: "5px 10px",
    borderRadius: "999px",
    border: activa ? "1px solid #86efac" : "1px solid transparent",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "11px",
    backgroundColor: activa
      ? esAdmin
        ? "#0284c7"
        : "#16a34a"
      : "#1f2937",
    color: "#ffffff",
    transition: "all 0.15s ease",
  });

  return (
    <NavegacionContext.Provider value={{ vista: parteActiva, irA }}>
      <div className="app-por-partes">
        <nav
          aria-label="Selector de parte AGRORED"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
            padding: "8px 14px",
            backgroundColor: "#0f172a",
            color: "#ffffff",
            fontFamily: "Arial, sans-serif",
            borderBottom: "2px solid #16a34a",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
            <strong
              onClick={() => irA("inicio")}
              style={{
                color: "#22c55e",
                fontSize: "14px",
                marginRight: "4px",
                cursor: "pointer",
              }}
            >
              AGRORED
            </strong>

            {PARTES_USUARIO.map((parte) => (
              <button
                key={parte.clave}
                type="button"
                onClick={() => irA(parte.clave)}
                style={estiloBoton(parteActiva === parte.clave, false)}
              >
                {parte.etiqueta}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
            <span
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              Admin:
            </span>

            {PARTES_ADMIN.map((parte) => (
              <button
                key={parte.clave}
                type="button"
                onClick={() => irA(parte.clave)}
                style={estiloBoton(parteActiva === parte.clave, true)}
              >
                {parte.etiqueta}
              </button>
            ))}
          </div>
        </nav>

        <main className="zona-parte-unica">
          <div className="barra-parte-actual">
            <span>
              Parte activa: <strong>{parteActual.etiqueta}</strong>
            </span>
          </div>

          <div className="marco-parte-unica">
            <ComponenteActual key={parteActiva} />
          </div>
        </main>
      </div>
    </NavegacionContext.Provider>
  );
}