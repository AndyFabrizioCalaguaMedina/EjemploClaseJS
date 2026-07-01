// src/pages/Contact.tsx
import { useRef, useState } from "react";

type FormData = {
 name: string;
 email: string;
 phone: string;
 interest: string;
 message: string;
};

const initialData: FormData = {
 name: "",
 email: "",
 phone: "",
 interest: "",
 message: "",
};

export function Contact() {
 const [form, setForm] = useState<FormData>(initialData);
 const [sent, setSent] = useState(false);
 const [error, setError] = useState("");

 const nameInputRef = useRef<HTMLInputElement>(null);

 function handleChange(
   event: React.ChangeEvent<
     HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
   >
 ) {
   const { name, value } = event.target;

   setForm({
     ...form,
     [name]: value,
   });

   setSent(false);
   setError("");
 }

 function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
   event.preventDefault();

   if (!form.name.trim()) {
     setError("Escribe tu nombre.");
     nameInputRef.current?.focus();
     return;
   }

   if (!form.email.trim()) {
     setError("Escribe tu correo.");
     return;
   }

   if (!form.interest.trim()) {
     setError("Selecciona un tema de interés.");
     return;
   }

   setSent(true);
   setError("");
 }

 function handleReset() {
   setForm(initialData);
   setSent(false);
   setError("");
   nameInputRef.current?.focus();
 }

 return (
   <section>
     <p className="text-danger fw-bold mb-1">Ruta /contacto</p>

     <h1>Solicitar información</h1>

     <p className="text-muted">
       Este formulario usa Hooks para guardar lo que escribe el usuario sin
       recargar la página.
     </p>

     <form className="card p-4 shadow-sm border-0" onSubmit={handleSubmit}>
       <label className="form-label">Nombre</label>
       <input
         ref={nameInputRef}
         name="name"
         className="form-control mb-3"
         placeholder="Ejemplo: Ana López"
         value={form.name}
         onChange={handleChange}
       />

       <label className="form-label">Correo</label>
       <input
         name="email"
         type="email"
         className="form-control mb-3"
         placeholder="Ejemplo: ana@correo.com"
         value={form.email}
         onChange={handleChange}
       />

       <label className="form-label">Teléfono</label>
       <input
         name="phone"
         className="form-control mb-3"
         placeholder="Ejemplo: 987654321"
         value={form.phone}
         onChange={handleChange}
       />

       <label className="form-label">Tema de interés</label>
       <select
         name="interest"
         className="form-select mb-3"
         value={form.interest}
         onChange={handleChange}
       >
         <option value="">Selecciona una opción</option>
         <option value="React">React</option>
         <option value="TypeScript">TypeScript</option>
         <option value="React Router">React Router</option>
         <option value="Hooks">Hooks</option>
       </select>

       <label className="form-label">Mensaje</label>
       <textarea
         name="message"
         className="form-control mb-3"
         rows={4}
         placeholder="Escribe tu consulta aquí..."
         value={form.message}
         onChange={handleChange}
       />

       {error && <div className="alert alert-danger">{error}</div>}

       <div className="d-flex gap-2">
         <button className="btn btn-danger" type="submit">
           Enviar
         </button>

         <button
           className="btn btn-outline-secondary"
           type="button"
           onClick={handleReset}
         >
           Limpiar
         </button>
       </div>
     </form>

     {sent && (
       <div className="alert alert-success mt-3">
         <h2 className="h5">Solicitud recibida</h2>

         <p className="mb-1">
           <strong>Nombre:</strong> {form.name}
         </p>

         <p className="mb-1">
           <strong>Correo:</strong> {form.email}
         </p>

         <p className="mb-1">
           <strong>Teléfono:</strong>{" "}
           {form.phone.trim() ? form.phone : "No registrado"}
         </p>

         <p className="mb-1">
           <strong>Interés:</strong> {form.interest}
         </p>

         <p className="mb-0">
           <strong>Mensaje:</strong>{" "}
           {form.message.trim() ? form.message : "Sin mensaje adicional"}
         </p>
       </div>
     )}
   </section>
 );
}