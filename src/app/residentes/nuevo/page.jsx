"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useState } from "react";
import Swal from "sweetalert2";

// Validaciones con Yup
const schema = yup.object().shape({
  nombre: yup.string().required("Nombre es obligatorio"),
  apellido: yup.string().required("Apellido es obligatorio"),
  genero: yup.string().required("Género es obligatorio"),
  fechaNacimiento: yup.string().required("Fecha de nacimiento es obligatoria"),
  telefono: yup.string().required("Teléfono es obligatorio"),
  correo: yup.string().email("Correo no válido").required("Correo es obligatorio"),
  instituto: yup.string().required("Instituto es obligatorio"),
  carrera: yup.string().required("Carrera es obligatoria"),
  foto: yup
    .mixed()
    .test("required", "Foto es obligatoria", (value) => value && value[0] instanceof File),
});

export default function NuevoResidente() {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("nombre", data.nombre);
      formData.append("apellido", data.apellido);
      formData.append("genero", data.genero);
      formData.append("fechaNacimiento", data.fechaNacimiento);
      formData.append("telefono", data.telefono);
      formData.append("correo", data.correo);
      formData.append("instituto", data.instituto);
      formData.append("carrera", data.carrera);
      formData.append("foto", data.foto[0]);

      const res = await fetch("http://localhost:4000/api/residentes", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Éxito",
          text: "Residente registrado con éxito!",
          timer: 2000,
          showConfirmButton: false,
        });
        reset();
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: result.message || "Error registrando residente",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ocurrió un error al enviar los datos",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-[var(--background)] text-[var(--foreground)] min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Nuevo Residente</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md mx-auto space-y-4 bg-white p-6 rounded shadow-md dark:bg-gray-800"
      >
        <div>
          <label className="block mb-1">Nombre</label>
          <input type="text" {...register("nombre")} className="border w-full p-2 rounded" />
          {errors.nombre && <p className="text-red-500 text-sm">{errors.nombre.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Apellido</label>
          <input type="text" {...register("apellido")} className="border w-full p-2 rounded" />
          {errors.apellido && <p className="text-red-500 text-sm">{errors.apellido.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Género</label>
          <select {...register("genero")} className="border w-full p-2 rounded">
            <option value="">Selecciona...</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro</option>
          </select>
          {errors.genero && <p className="text-red-500 text-sm">{errors.genero.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Fecha de Nacimiento</label>
          <input type="date" {...register("fechaNacimiento")} className="border w-full p-2 rounded" />
          {errors.fechaNacimiento && <p className="text-red-500 text-sm">{errors.fechaNacimiento.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Teléfono</label>
          <input type="text" {...register("telefono")} className="border w-full p-2 rounded" />
          {errors.telefono && <p className="text-red-500 text-sm">{errors.telefono.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Correo</label>
          <input type="email" {...register("correo")} className="border w-full p-2 rounded" />
          {errors.correo && <p className="text-red-500 text-sm">{errors.correo.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Instituto</label>
          <input type="text" {...register("instituto")} className="border w-full p-2 rounded" />
          {errors.instituto && <p className="text-red-500 text-sm">{errors.instituto.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Carrera</label>
          <input type="text" {...register("carrera")} className="border w-full p-2 rounded" />
          {errors.carrera && <p className="text-red-500 text-sm">{errors.carrera.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Foto</label>
          <input type="file" accept="image/*" {...register("foto")} className="border w-full p-2 rounded" />
          {errors.foto && <p className="text-red-500 text-sm">{errors.foto.message}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Guardando..." : "Registrar"}
        </button>
      </form>
    </div>
  );
}
