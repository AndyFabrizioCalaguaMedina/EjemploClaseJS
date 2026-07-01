// src/pages/Courses.tsx
import { useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { CourseForm } from "../components/CourseForm";
import { useCourses } from "../hooks/useCourses";   

export function Courses() {
  const { courses, loading, error, addCourse, removeCourse, reload } = useCourses();
  const [search, setSearch] = useState("");
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <p className="alert alert-info my-4">Cargando cursos...</p>;
  }

  if (error) {
    return (
      <div className="alert alert-danger my-4">
        <p className="mb-2">{error}</p>
        <button className="btn btn-danger btn-sm" onClick={reload}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <section className="my-4">
      {/* Formulario para disparar el POST */}
      <CourseForm onCreate={addCourse} />
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Buscar curso..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="row g-3">
        {filteredCourses.map((course) => (
          <div className="col-md-3" key={course.id}>
            <ProductCard course={course} onDelete={removeCourse} />
          </div>
        ))}
      </div>
    </section>
  );
}