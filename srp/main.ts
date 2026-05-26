// Principio de resposabilidad unica

class Usuario {
    private nombre: string;
    private email: string;

    constructor(nombre: string, email: string){
        this.nombre = nombre;
        this.email = email;
    }

    validar_email(){
        return this.email.includes("@");
    }

    setEmail(email: string){
        this.email = email;
    }

    getEmail(){
        return this.email;
    }
    
    setNombre(nombre: string){
        this.nombre = nombre;
    }

    getNombre(){
        return this.nombre;
    }
}

class UsuarioRepositorio {

    guardar(usuario: Usuario){
        console.log(`Guardando ${usuario.getNombre()} en BD`);
    }

    cargar(){
        // Logica para cargar un usuario.
    }
}

class EmailService {
    enviar_email(usuario: Usuario, mensaje: string) {
        console.log(`Enviando email a ${usuario.getEmail()}: ${mensaje}`);
    }
}

// Uso
const usuario = new Usuario("Juan", "juan@email.com");
const repositorio = new UsuarioRepositorio();
const email_service = new EmailService();

repositorio.guardar(usuario);
email_service.enviar_email(usuario, "Bienvenido!");