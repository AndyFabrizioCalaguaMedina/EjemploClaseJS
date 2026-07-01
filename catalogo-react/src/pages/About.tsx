// src/pages/About.tsx
export function About() {
    return (
        <section className="card p-4 shadow-sm border-0">
            <p className="text-danger fw-bold mb-2">Ruta /nosotros</p>
            <h1>Sobre la aplicación</h1>
            <p>
                Esta app demuestra cómo React integra navegación, componentes
                reutilizables y formularios para construir una solución web.
            </p>
            <ul>
                <li>Navbar: navegación interna.</li>
                <li>Courses: listado construido con componentes.</li>
                <li>Contact: formulario controlado.</li>
            </ul>
        </section>
    );
}