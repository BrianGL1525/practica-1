// src/services/residentesService.js

const API_URL = "http://localhost:4000/api/residentes";

// Obtener todos los residentes
export async function getResidentes() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Error al obtener residentes");
  return res.json();
}

// Eliminar residente
export async function deleteResidente(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar residente");
  return res.json();
}

// Crear residente (con foto)
export async function createResidente(data) {
  const formData = new FormData();
  Object.keys(data).forEach((key) => {
    if (data[key]) formData.append(key, data[key]);
  });

  const res = await fetch(API_URL, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Error al crear residente");
  return res.json();
}

// Actualizar residente (con foto opcional)
export async function updateResidente(id, data) {
  const formData = new FormData();
  Object.keys(data).forEach((key) => {
    if (data[key]) formData.append(key, data[key]);
  });

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData,
  });

  if (!res.ok) throw new Error("Error al actualizar residente");
  return res.json();
}
