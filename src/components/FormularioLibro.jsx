import { useState, useEffect } from "react";

function FormularioLibro({ onGuardar, libroEditando, cancelarEdicion }) {
  const [formData, setFormData] = useState({
    isbn: "",
    titulo: "",
    autor: "",
    genero: "",
  });

  useEffect(() => {
    if (libroEditando) {
      setFormData(libroEditando);
    } else {
      setFormData({ isbn: "", titulo: "", autor: "", genero: "" });
    }
  }, [libroEditando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onGuardar(formData);
    if (ok) setFormData({ isbn: "", titulo: "", autor: "", genero: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="text"
        name="isbn"
        placeholder="ISBN"
        value={formData.isbn}
        onChange={handleChange}
        disabled={!!libroEditando}
        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
        required
      />
      <input
        type="text"
        name="titulo"
        placeholder="Título"
        value={formData.titulo}
        onChange={handleChange}
        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
        required
      />
      <input
        type="text"
        name="autor"
        placeholder="Autor"
        value={formData.autor}
        onChange={handleChange}
        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
        required
      />
      <input
        type="text"
        name="genero"
        placeholder="Género"
        value={formData.genero}
        onChange={handleChange}
        className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-teal-500 outline-none"
        required
      />

      <div className="flex gap-3 mt-2">
        <button
          type="submit"
          className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-md shadow"
        >
          {libroEditando ? "Guardar Cambios" : "Agregar Libro"}
        </button>

        {libroEditando && (
          <button
            type="button"
            onClick={cancelarEdicion}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md shadow"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioLibro;
