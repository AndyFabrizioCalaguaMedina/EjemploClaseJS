// src/hooks/useCourses.ts
import { useEffect, useState } from "react";
import type { Course, CourseInput } from "../data/courses";
import { getCourses, createCourse, deleteCourse }
    from "../services/courseService";
export function useCourses() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    async function loadCourses() {
        try {
            setLoading(true);
            setError(null);
            const data = await getCourses();
            setCourses(data);
        } catch {
            setError("No se pudo conectar con la API");
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
       
        loadCourses();
    }, []);
    async function addCourse(input: CourseInput) {
        const created = await createCourse(input);
        setCourses([...courses, created]);
    }
    async function removeCourse(id: number) {
        await deleteCourse(id);
        setCourses(courses.filter((course) => course.id !== id));
    }
    return {
        courses,
        loading,
        error,
        addCourse,
        removeCourse,
        reload: loadCourses
    };
}
