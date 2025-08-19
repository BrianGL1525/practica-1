"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";

// ✅ Esquema de validación con Yup
const schema = yup.object().shape({
  nombre: yup.string().required("El nombre es obligatorio"),
  apellido: yup.string().required("El apellido es obligatorio"),
  genero: yup.string().required("Selecciona un género"),
  fechaNacimiento: yup.date().required("La fecha es obligatoria"),
  telefono: yup.string().required("El teléfono es obligatorio"),
  correo: yup.string().email("Correo inválido").required("El correo es obligatorio"),
  instituto: yup.string().required("El instituto es obligatorio"),
  carrera: yup.string().required("La carrera es obligatoria"),
});

export default function EditarResidente() {
  const router = useRouter();
  const params = useParams(); // 👈 obtiene el [id] de la URL
  const { id } = params;

  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // ✅ Cargar datos del residente
  useEffect(() => {
    async function fetchResidente() {
      try {
        const res = await axios.get(`http://localhost:4000/api/residentes/${id}`);
        const residente = res.data;

        // Prefill form
        Object.keys(residente).forEach((key) => {
          if (key !== "foto") setValue(key, residente[key]);
        });

        if (residente.foto) {
          setPreview(`http://localhost:4000${residente.foto}`);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error cargando residente:", error);
        setLoading(false);
      }
    }
    fetchResidente();
  }, [id, setValue]);

  // ✅ Manejo de submit (FormData para imagen)
  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      Object.keys(data).forEach((key) => {
        formData.append(key, data[key]);
      });

      // Imagen nueva
      if (data.foto && data.foto[0]) {
        formData.append("foto", data.foto[0]);
      }

      await axios.put(`http://localhost:4000/api/residentes/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Residente actualizado correctamente ✅");
      router.push("/residentes");
    } catch (error) {
      console.error("Error al actualizar:", error);
      alert("Hubo un error al actualizar el residente ❌");
    }
  };

  if (loading) return <p>Cargando datos...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow p-6 rounded-xl">
      <h1 className="text-2xl font-bold mb-4">Editar Residente</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input {...register("nombre")} placeholder="Nombre" className="w-full border p-2" />
        <p className="text-red-500 text-sm">{errors.nombre?.message}</p>

        <input {...register("apellido")} placeholder="Apellido" className="w-full border p-2" />
        <p className="text-red-500 text-sm">{errors.apellido?.message}</p>

        <select {...register("genero")} className="w-full border p-2">
          <option value="">Seleccione un género</option>
          <option value="Masculino">Masculino</option>
          <option value="Femenino">Femenino</option>
        </select>
        <p className="text-red-500 text-sm">{errors.genero?.message}</p>

        <input type="date" {...register("fechaNacimiento")} className="w-full border p-2" />
        <p className="text-red-500 text-sm">{errors.fechaNacimiento?.message}</p>

        <input {...register("telefono")} placeholder="Teléfono" className="w-full border p-2" />
        <p className="text-red-500 text-sm">{errors.telefono?.message}</p>

        <input {...register("correo")} placeholder="Correo" type="email" className="w-full border p-2" />
        <p className="text-red-500 text-sm">{errors.correo?.message}</p>

        <input {...register("instituto")} placeholder="Instituto" className="w-full border p-2" />
        <p className="text-red-500 text-sm">{errors.instituto?.message}</p>

        <input {...register("carrera")} placeholder="Carrera" className="w-full border p-2" />
        <p className="text-red-500 text-sm">{errors.carrera?.message}</p>

        <div>
          <label>Foto:</label>
          <input type="file" {...register("foto")} className="w-full" />
          {preview && <img src={preview} alt="Foto actual" className="mt-2 w-32 h-32 object-cover rounded-md" />}
        </div>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Guardar Cambios
        </button>
      </form>
    </div>
  );
}
