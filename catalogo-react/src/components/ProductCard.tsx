// src/components/ProductCard.tsx
import type { Course } from "../data/courses"; 
import { useCart } from "../context/CartContext";

type ProductCardProps = {
  course: Course;
  onDelete?: (id: number) => void;
};

export function ProductCard({ course, onDelete }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="card h-100 shadow-sm border-0 p-3 d-flex flex-column justify-content-between">
      {/* 1. Datos del curso pintados */}
      <div>
        <span className="badge bg-info text-dark mb-2">{course.level}</span>
        <h5 className="card-title fs-6 fw-bold">{course.name}</h5>
        <p className="card-text text-primary fw-semibold mb-3">S/. {course.price}</p>
      </div>
      <div className="d-flex gap-2 mt-auto">
        <button 
          className="btn btn-primary btn-sm flex-grow-1" 
          onClick={() => addToCart(course)}
        >
          + Carrito
        </button>

        {onDelete && (
          <button 
            className="btn btn-outline-danger btn-sm" 
            onClick={() => onDelete(course.id)}
          >
            Eliminar
          </button>
        )}
      </div>
    </article>
  );
}