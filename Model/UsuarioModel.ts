export class UsuarioModel {

    private usuario = "usuario1";
    private password = "13579";

    iniciarSesion(usuario: string, password: string): boolean {

        return this.usuario === usuario && this.password === password;
    }
}