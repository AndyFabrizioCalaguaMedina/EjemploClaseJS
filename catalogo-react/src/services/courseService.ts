// src/services/courseService.ts
import type { Course, CourseInput } from "../data/course";

const API_URL = "http://localhost:3001/courses";

// GET: Listar cursos
export async function getCourses(): Promise<Course[]> {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("No se pudieron cargar los cursos");
  return response.json();
}

// POST: Crear un curso
export async function createCourse(input: CourseInput): Promise<Course> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) throw new Error("No se pudo crear el curso");
  return response.json();
}

// DELETE: Eliminar un curso
export async function deleteCourse(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("No se pudo eliminar el curso");
}