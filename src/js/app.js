const peliculaUno = new Pelicula("Harry Potter y la piedra filosofal", 1);
const peliculaDos = new Pelicula("Barbie", 2);
const serieUno = new Serie("Stranger Things", 3, 10);



// Prueba de los objetos y sus métodos
console.log(peliculaUno.reproducir()); // reproduciendo pelicula... Harry Potter y la piedra filosofal
console.log(peliculaDos); // Muestra el objeto peliculaDos con sus propiedades y métodos

console.log(serieUno.reproducirCapitulo()); // reproduciendo capitulo... Stranger Things
console.log(serieUno); // Muestra el objeto serieUno con sus propiedades y métodos, incluyendo los heredados de la clase Pelicula




