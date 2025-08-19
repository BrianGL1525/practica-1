"use client";

import { useEffect, useState } from "react";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function Residentes() {
  const [residentes, setResidentes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);

  const [selectedResidente, setSelectedResidente] = useState(null);
  const [editingResidente, setEditingResidente] = useState(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/residentes")
      .then((res) => res.json())
      .then((data) => {
        setResidentes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al obtener residentes:", err);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("¿Estás seguro de eliminar este residente?")) return;
    try {
      const res = await fetch(`http://localhost:4000/api/residentes/${id}`, { method: "DELETE" });
      const data = await res.json();
      console.log(data.message);
      setResidentes((prev) => prev.filter((r) => r.id !== id));
    } catch (error) {
      console.error("Error eliminando residente:", error);
    }
  };

  const handleView = (residente) => {
    setSelectedResidente(residente);
    setViewModalVisible(true);
  };

  const closeViewModal = () => {
    setViewModalVisible(false);
    setSelectedResidente(null);
  };

  const handleEdit = (residente) => {
    if (!confirm("¿Deseas editar este residente?")) return;
    setEditingResidente(residente);
    setEditModalVisible(true);
  };

  const closeEditModal = () => {
    setEditModalVisible(false);
    setEditingResidente(null);
  };

  const handleSaveEdit = async () => {
    try {
      const res = await fetch(`http://localhost:4000/api/residentes/${editingResidente.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingResidente),
      });
      const data = await res.json();
      console.log(data.message);

      setResidentes((prev) =>
        prev.map((r) => (r.id === editingResidente.id ? editingResidente : r))
      );

      closeEditModal();
    } catch (err) {
      console.error("Error al guardar cambios:", err);
    }
  };

  if (loading) return <p className="text-center mt-10 text-gray-500">Cargando residentes...</p>;

  return (
    <div className="p-8 bg-[var(--background)] text-[var(--foreground)] min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Lista de Residentes</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg dark:bg-gray-900 dark:text-white">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">Nombre</th>
              <th className="py-2 px-4 border-b">Apellido</th>
              <th className="py-2 px-4 border-b">Género</th>
              <th className="py-2 px-4 border-b">Fecha Nacimiento</th>
              <th className="py-2 px-4 border-b">Teléfono</th>
              <th className="py-2 px-4 border-b">Correo</th>
              <th className="py-2 px-4 border-b">Instituto</th>
              <th className="py-2 px-4 border-b">Carrera</th>
              <th className="py-2 px-4 border-b">Foto</th>
              <th className="py-2 px-4 border-b">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {residentes.map((r) => (
              <tr key={r.id} className="text-center border-b">
                <td className="py-2 px-4">{r.id}</td>
                <td className="py-2 px-4">{r.nombre}</td>
                <td className="py-2 px-4">{r.apellido}</td>
                <td className="py-2 px-4">{r.genero || "—"}</td>
                <td className="py-2 px-4">{r.fechaNacimiento ? new Date(r.fechaNacimiento).toLocaleDateString() : "—"}</td>
                <td className="py-2 px-4">{r.telefono || "—"}</td>
                <td className="py-2 px-4">{r.correo || "—"}</td>
                <td className="py-2 px-4">{r.instituto || "—"}</td>
                <td className="py-2 px-4">{r.carrera || "—"}</td>
                <td className="py-2 px-4">{r.foto ? <img src={`http://localhost:4000${r.foto}`} alt={r.nombre} className="h-12 w-12 object-cover rounded-full mx-auto" /> : "Sin foto"}</td>
                <td className="py-2 px-4 space-x-2 flex justify-center">
                  <button onClick={() => handleView(r)} className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded flex items-center gap-1"><FaEye /> Ver</button>
                  <button onClick={() => handleEdit(r)} className="bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded flex items-center gap-1"><FaEdit /> Editar</button>
                  <button onClick={() => handleDelete(r.id)} className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded flex items-center gap-1"><FaTrash /> Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Ver */}
      {viewModalVisible && selectedResidente && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-96 relative">
            <h2 className="text-xl font-bold mb-4">Detalles del Residente</h2>
            <p><strong>Nombre:</strong> {selectedResidente.nombre}</p>
            <p><strong>Apellido:</strong> {selectedResidente.apellido}</p>
            <p><strong>Género:</strong> {selectedResidente.genero || "—"}</p>
            <p><strong>Fecha de Nacimiento:</strong> {selectedResidente.fechaNacimiento ? new Date(selectedResidente.fechaNacimiento).toLocaleDateString() : "—"}</p>
            <p><strong>Teléfono:</strong> {selectedResidente.telefono || "—"}</p>
            <p><strong>Correo:</strong> {selectedResidente.correo || "—"}</p>
            <p><strong>Instituto:</strong> {selectedResidente.instituto || "—"}</p>
            <p><strong>Carrera:</strong> {selectedResidente.carrera || "—"}</p>
            {selectedResidente.foto && <img src={`http://localhost:4000${selectedResidente.foto}`} alt={selectedResidente.nombre} className="h-24 w-24 object-cover rounded-full mt-4" />}
            <button onClick={closeViewModal} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 dark:hover:text-white font-bold">X</button>
          </div>
        </div>
      )}

      {/* Modal Editar */}
      {editModalVisible && editingResidente && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-96 relative overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl font-bold mb-4">Editar Residente</h2>

            {/** Todos los campos editables */}
            <label className="block mb-2">
              Nombre:
              <input type="text" className="border w-full p-1 rounded" value={editingResidente.nombre} onChange={(e) => setEditingResidente({...editingResidente, nombre: e.target.value})} />
            </label>
            <label className="block mb-2">
              Apellido:
              <input type="text" className="border w-full p-1 rounded" value={editingResidente.apellido} onChange={(e) => setEditingResidente({...editingResidente, apellido: e.target.value})} />
            </label>
            <label className="block mb-2">
              Género:
              <input type="text" className="border w-full p-1 rounded" value={editingResidente.genero || ""} onChange={(e) => setEditingResidente({...editingResidente, genero: e.target.value})} />
            </label>
            <label className="block mb-2">
              Fecha de Nacimiento:
              <input type="date" className="border w-full p-1 rounded" value={editingResidente.fechaNacimiento ? editingResidente.fechaNacimiento.split('T')[0] : ""} onChange={(e) => setEditingResidente({...editingResidente, fechaNacimiento: e.target.value})} />
            </label>
            <label className="block mb-2">
              Teléfono:
              <input type="text" className="border w-full p-1 rounded" value={editingResidente.telefono || ""} onChange={(e) => setEditingResidente({...editingResidente, telefono: e.target.value})} />
            </label>
            <label className="block mb-2">
              Correo:
              <input type="email" className="border w-full p-1 rounded" value={editingResidente.correo || ""} onChange={(e) => setEditingResidente({...editingResidente, correo: e.target.value})} />
            </label>
            <label className="block mb-2">
              Instituto:
              <input type="text" className="border w-full p-1 rounded" value={editingResidente.instituto || ""} onChange={(e) => setEditingResidente({...editingResidente, instituto: e.target.value})} />
            </label>
            <label className="block mb-2">
              Carrera:
              <input type="text" className="border w-full p-1 rounded" value={editingResidente.carrera || ""} onChange={(e) => setEditingResidente({...editingResidente, carrera: e.target.value})} />
            </label>
            <label className="block mb-2">
              Foto (URL):
              <input type="text" className="border w-full p-1 rounded" value={editingResidente.foto || ""} onChange={(e) => setEditingResidente({...editingResidente, foto: e.target.value})} />
            </label>
            {editingResidente.foto && <img src={`http://localhost:4000${editingResidente.foto}`} alt="preview" className="h-24 w-24 object-cover rounded-full mt-2" />}

            <div className="flex justify-end gap-2 mt-4">
              <button onClick={handleSaveEdit} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded">Guardar</button>
              <button onClick={closeEditModal} className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded">Cancelar</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
