export default class Libro {
  isbn;
  titulo;
  autor;
  genero;

  static items = [];

  // Cargo desde localStorage
  static {
    const data = localStorage.getItem("libros");
    if (data) {
      this.items = JSON.parse(data);
    }
  }

  // Guardo cambios en localStorage
  static save() {
    localStorage.setItem("libros", JSON.stringify(this.items));
  }

  // Creo un nuevo libro
  static crear(isbn, titulo, autor, genero) {
    const libro = new Libro(isbn, titulo, autor, genero);
    this.items.push(libro);
    this.save();
    return libro;
  }

  // Elimino un libro por el codigo ISBN
  static eliminar(isbn) {
    this.items = this.items.filter((l) => l.isbn !== isbn);
    this.save();
  }

  // Actualizo los datos de un libro existente por el codigo ISBN
  static actualizar(isbn, nuevosDatos) {
    const libro = this.items.find((l) => l.isbn === isbn);
    if (libro) {
      Object.assign(libro, nuevosDatos);
      this.save();
    }
  }

  constructor(isbn, titulo, autor, genero) {
    this.isbn = isbn;
    this.titulo = titulo;
    this.autor = autor;
    this.genero = genero;
  }
}