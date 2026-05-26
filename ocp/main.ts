abstract class Forma {

    abstract calcular_area(): number;

}

class Circulo extends Forma {

    radio: number;

    constructor(radio: number){
        super();
        this.radio = radio;
    }

    calcular_area(): number {
        return 3.1416 * this.radio ** 2;
    }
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

class Triangulo extends Forma {
        
    base: number;
    altura: number;

    constructor(base: number,altura: number){
        super();
        this.base = base;
        this.altura = altura;
    }

    calcular_area(): number {
        return (this.base * this.altura) / 2;
    }
}

class CalculadoraArea{
    calcular_area_total(formas: Forma[]){
        return formas.reduce(
            (total, forma) => total + forma.calcular_area(), 0 
        )
    }
}

// Uso - Ahora podemos agregar nuevas formas sin modificar CalculadoraArea
const formas = [
    new Circulo(5),
    new Rectangulo(4, 6),
    new Triangulo(3, 8)
]

const calculadora = new CalculadoraArea();
const area_total = calculadora.calcular_area_total(formas);
console.log(`Área total: ${area_total}`);