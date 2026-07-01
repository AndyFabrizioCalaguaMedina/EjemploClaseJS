// src/components/CourseForm.tsx
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { CourseInput } from "../data/courses";

type Props = {
    onCreate: (course: CourseInput) => Promise<void>;
};

type FormState = {
    name: string;
    level: string;
    price: string;
    available: boolean;
};

const initialForm: FormState = {
    name: "",
    level: "Básico",
    price: "",
    available: true,
};

export function CourseForm({ onCreate }: Props) {
    const [form, setForm] = useState<FormState>(initialForm);

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value, type } = e.target;

        if (type === "checkbox") {
            const checked = (e.target as HTMLInputElement).checked;

            setForm({
                ...form,
                [name]: checked,
            });

            return;
        }

        setForm({
            ...form,
            [name]: value,
        });
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!form.name.trim() || Number(form.price) <= 0) {
            alert("Completa nombre y precio mayor que cero");
            return;
        }

        await onCreate({
            name: form.name,
            level: form.level,
            price: Number(form.price),
            available: form.available,
        });

        setForm(initialForm);
    }

    return (
        <form className="card p-4 shadow-sm border-0 mb-4" onSubmit={handleSubmit}>
            <h2 className="h4 mb-3">Crear curso</h2>

            <label className="form-label">Nombre del curso</label>
            <input
                className="form-control mb-3"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ejemplo: React con APIs"
            />

            <label className="form-label">Nivel</label>
            <select
                className="form-select mb-3"
                name="level"
                value={form.level}
                onChange={handleChange}
            >
                <option value="Básico">Básico</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
            </select>

            <label className="form-label">Precio</label>
            <input
                className="form-control mb-3"
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="Ejemplo: 120"
            />

            <div className="form-check mb-3">
                <input
                    className="form-check-input"
                    type="checkbox"
                    name="available"
                    id="available"
                    checked={form.available}
                    onChange={handleChange}
                />

                <label className="form-check-label" htmlFor="available">
                    Curso disponible
                </label>
            </div>

            <button className="btn btn-danger" type="submit">
                Crear curso
            </button>
        </form>
    );
}