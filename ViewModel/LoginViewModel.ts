import { UsuarioModel } from "../Model/UsuarioModel";

export class LoginViewModel {

    private model = new UsuarioModel();

    iniciarSesion(usuario: string, password: string): string {

        if (this.model.iniciarSesion(usuario, password)) {
            return "Bienvenido al sistema";
        }

        return "Usuario o contraseña incorrectos";
    }
}