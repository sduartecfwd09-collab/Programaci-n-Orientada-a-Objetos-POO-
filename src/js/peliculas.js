// Plantilla de clase
class Pelicula {
    constructor(nombre, id){
        this.nombre = nombre;
        this.id = id;
    }
    reproducir(){
        return `reproduciendo pelicula... ${this.nombre}`;
    }

}