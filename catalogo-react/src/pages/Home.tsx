// src/pages/Home.tsx
import { Link } from "react-router-dom";
export function Home() {
    return (
        <section className="p-4 rounded-3 bg-light">
            <p className="text-danger fw-bold mb-2">
                Semana 12 · Elementos de React
            </p>
            <h1>Catálogo UTP multipágina</h1>
            <p className="lead">
                Hoy convertimos el mini catálogo de la Semana 11 en una aplicación
                con rutas, componentes reutilizables y formulario.
            </p>
            <Link className="btn btn-danger" to="/cursos">
                Ver cursos
            </Link>
        </section>
    );
}