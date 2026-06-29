# Patrón de Arquitectura MVVM (Model - View - ViewModel)



# Descripción del proyecto

Este proyecto implementa el patrón de arquitectura **MVVM (Model - View - ViewModel)** utilizando el lenguaje **TypeScript**.

Como caso práctico se desarrolló un módulo de **Inicio de Sesión**, en el cual un usuario ingresa un nombre de usuario y una contraseña para acceder al sistema.

El objetivo del proyecto es demostrar cómo la información fluye entre las diferentes capas de la arquitectura, separando la interfaz gráfica, la lógica de presentación y la lógica del negocio.

---

# Objetivos

* Comprender el funcionamiento del patrón arquitectónico MVVM.
* Aplicar la separación de responsabilidades entre View, ViewModel y Model.
* Implementar un ejemplo práctico utilizando TypeScript.
* Mantener una estructura organizada del proyecto siguiendo la arquitectura MVVM.

---

# Estructura del proyecto

```text
src/
│
├── models/
│      UsuarioModel.ts
│
├── viewmodels/
│      LoginViewModel.ts
│
├── views/
│      LoginView.ts
│
└── index.ts
```

## Descripción de cada carpeta

### models/

Contiene la lógica del negocio y los datos de la aplicación.

Archivo:

```
UsuarioModel.ts
```

Responsabilidades:

* Almacenar los datos del usuario.
* Validar las credenciales.
* No conocer la interfaz gráfica.

---

### viewmodels/

Contiene la lógica de presentación.

Archivo:

```
LoginViewModel.ts
```

Responsabilidades:

* Recibir las acciones desde la View.
* Comunicarse con el Model.
* Procesar el resultado.
* Enviar la respuesta a la View.

---

### views/

Contiene la interfaz de usuario.

Archivo:

```
LoginView.ts
```

Responsabilidades:

* Capturar la información ingresada por el usuario.
* Enviar los datos al ViewModel.
* Mostrar el resultado obtenido.

---

### index.ts

Es el punto de entrada de la aplicación.

Responsabilidades:

* Crear los objetos.
* Conectar las capas de la arquitectura.
* Iniciar la ejecución del programa.

---

# Problema planteado

Se desarrolló un módulo de Inicio de Sesión donde el usuario debe ingresar un nombre de usuario y una contraseña.

El sistema debe validar las credenciales y mostrar uno de los siguientes mensajes:

* Bienvenido al sistema.
* Usuario o contraseña incorrectos.

Este ejercicio permite demostrar cómo se comunica cada componente de la arquitectura MVVM.

---

# Aplicación del patrón MVVM

## Model

El Model contiene la lógica encargada de validar las credenciales del usuario.

No conoce la interfaz gráfica ni interactúa directamente con el usuario.

---

## ViewModel

El ViewModel recibe la información enviada desde la View.

Posteriormente solicita al Model la validación del usuario y procesa el resultado obtenido.

Finalmente devuelve un mensaje para que la View lo muestre.

---

## View

La View representa la interfaz con la que interactúa el usuario.

Su función consiste en recibir los datos ingresados, enviarlos al ViewModel y mostrar el resultado recibido.

No contiene lógica del negocio.

