import { LoginViewModel } from "../ViewModel/LoginViewModel";

export class LoginView {

    private viewModel = new LoginViewModel();

    iniciarSesion(usuario: string, password: string): void {

        const resultado = this.viewModel.iniciarSesion(usuario, password);

        console.log(resultado);
    }
}