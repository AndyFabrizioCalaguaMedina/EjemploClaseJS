
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export function Cart() {
    const { cart, removeFromCart, clearCart } = useCart();
    const total = cart.reduce((sum, course) => sum + course.price, 0);
    if (cart.length === 0) {
        return (
            <section className="card p-4 shadow-sm border-0">
                <h1>Carrito vacío</h1>
                <p>Agrega cursos desde la ruta /cursos.</p>
                <Link className="btn btn-danger" to="/cursos">Ver cursos</Link>
            </section>
        );
    }
    return (
        <section>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <p className="text-danger fw-bold mb-1">Ruta /carrito</p>
                    <h1>Carrito de cursos</h1>
                </div>
                <button className="btn btn-outline-secondary" onClick={clearCart}>
                    Vaciar carrito
                </button>
            </div>
            {cart.map((course) => (
                <article className="card p-3 mb-2" key={course.id}>
                    <div className="d-flex justify-content-between align-items-center">
                        <strong>{course.name} · S/ {course.price}</strong>
                        <button className="btn btn-sm btn-outline-danger"
                            onClick={() => removeFromCart(course.id)}>
                            Quitar
                        </button>
                    </div>
                </article>
            ))}
            <div className="alert alert-dark mt-3">
                Total: S/ {total}
            </div>
            <Link className="btn btn-danger" to="/contacto">
                Solicitar información
            </Link>
        </section>
    );
}