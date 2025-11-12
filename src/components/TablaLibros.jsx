function TablaLibros({ libros, onEliminar, onEditar }) {
  return (
    <table className="w-full border-collapse bg-white shadow-md rounded-lg overflow-hidden">
      <thead className="bg-gray-800 text-white">
        <tr>
          <th className="border p-3 text-left">ISBN</th>
          <th className="border p-3 text-left">Título</th>
          <th className="border p-3 text-left">Autor</th>
          <th className="border p-3 text-left">Género</th>
          <th className="border p-3 text-center">Opciones</th>
        </tr>
      </thead>
      <tbody>
        {libros.map((libro, i) => (
          <tr
            key={libro.isbn}
            className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}
          >
            <td className="border p-3">{libro.isbn}</td>
            <td className="border p-3">{libro.titulo}</td>
            <td className="border p-3">{libro.autor}</td>
            <td className="border p-3">{libro.genero}</td>
            <td className="border p-3 text-center">
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => onEditar(libro)}
                  className="px-3 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded-md shadow"
                >
                  Editar
                </button>
                <button
                  onClick={() => onEliminar(libro.isbn)}
                  className="px-3 py-1 bg-gray-700 hover:bg-gray-800 text-white rounded-md shadow"
                >
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TablaLibros;
