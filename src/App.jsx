import { useState } from "react";
import Libro from "./classes/Libro";
import Titulo from "./components/Titulo";
import TablaLibros from "./components/TablaLibros";
import FormularioLibro from "./components/FormularioLibro";

function App() {
  const [libros, setLibros] = useState(Libro.items);
  const [libroEditando, setLibroEditando] = useState(null);

  const handleGuardar = (datos) => {
    const isbn = datos.isbn.trim();
    const titulo = (datos.titulo || "").trim();
    const autor = (datos.autor || "").trim();
    const genero = (datos.genero || "").trim();

    if (!isbn || !titulo || !autor || !genero) {
      alert("Por favor completa todos los campos antes de guardar.");
      return false;
    }

    if (libroEditando) {
      Libro.actualizar(isbn, { titulo, autor, genero });
      setLibroEditando(null);
      setLibros([...Libro.items]);
      alert("Cambios guardados correctamente");
      return true;
    } else {
      const existe = Libro.items.some((l) => l.isbn === isbn);
      if (existe) {
        alert("Ya existe un libro con ese ISBN. Verifica el ISBN e intenta nuevamente.");
        return false;
      }

      Libro.crear(isbn, titulo, autor, genero);
      setLibros([...Libro.items]);
      alert("Libro agregado correctamente");
      return true;
    }
  };

  const handleEliminar = (isbn) => {
    if (confirm("Estas seguro de eliminar este libro?")) {
      Libro.eliminar(isbn);
      setLibros([...Libro.items]);
    }
  };

  const handleEditar = (libro) => {
    setLibroEditando(libro);
  };

  const cancelarEdicion = () => {
    setLibroEditando(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center gap-8">
      <Titulo>Gestor de Biblioteca Personal</Titulo>

      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-xl">
        <FormularioLibro
          onGuardar={handleGuardar}
          libroEditando={libroEditando}
          cancelarEdicion={cancelarEdicion}
        />
      </div>

      <div className="w-full max-w-5xl">
        <TablaLibros
          libros={libros}
          onEliminar={handleEliminar}
          onEditar={handleEditar}
        />
      </div>
    </div>
  );
}

export default App;
