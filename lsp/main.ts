abstract class Forma {
    abstract calcular_area(): number;
}

class Rectangulo extends Forma {
    ancho: number;
    alto: number;

    constructor(ancho: number, alto: number) {
        super();
        this.ancho = ancho;
        this.alto = alto;
    }

    calcular_area(): number {
        return this.ancho * this.alto;
    }
}

class Cuadrado extends Forma {
    lado: number;
    constructor(lado: number){
        super();
        this.lado = lado;
    }

    calcular_area(): number {
        return this.lado**2;
    }
}

// Ahora ambas clases son sustituibles
function calcular_area_total(formas: Forma[]){
    return formas.reduce(
        (total, forma) => total + forma.calcular_area(), 0
    )
}

// Uso
const formas = [new Rectangulo(5, 4), new Cuadrado(3)]

const area_total = calcular_area_total(formas);
console.log(`Área total: ${area_total}`);