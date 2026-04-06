// Herencia de clase
class Serie extends Pelicula {
    constructor(nombre,id,cap){
        super(nombre,id);
        this.cap = cap;
    }


   reproducirCapitulo(){
    return `reproduciendo capitulo ${this.cap}... ${this.nombre}`;
   }
}