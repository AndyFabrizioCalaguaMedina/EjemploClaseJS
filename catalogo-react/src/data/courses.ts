// src/data/courses.ts
export type Course = {
  id: number;
  name: string;
  level: string;
  price: number;
  available: boolean;
};

export type CourseInput = Omit<Course, "id">;

export const courses: Course[] = [
    { id: 1, name: "React", price: 59, available: true, level: "Básico" },
    { id: 2, name: "TypeScript", price: 49, available: true, level: "Intermedio" },
    { id: 3, name: "Bootstrap", price: 39, available: false, level: "Básico" },
    {
        id: 4, name: "React Router", price: 45, available: true, level: "Intermedio"
    },
];