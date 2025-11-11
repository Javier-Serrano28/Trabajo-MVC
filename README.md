# Trabajo-MVC
El trabajo de la materia arquitectura

Excuse Generator MVC App
1. Descripción del proyecto

Este es un pequeño proyecto web que genera excusas aleatorias usando una API gratuita. El usuario puede generar excusas con un clic, ver una animación suave cuando aparece una nueva frase y revisar un historial con todas las excusas generadas. Está construido únicamente con HTML, CSS y JavaScript, sin frameworks.

2. Patrón arquitectónico utilizado

El proyecto implementa el patrón Modelo Vista Controlador (MVC) para organizar mejor la lógica:

Modelo: se encarga de obtener los datos desde la API.

Vista: maneja la presentación, muestra la excusa y actualiza el historial.

Controlador: coordina las acciones, recibe eventos y comunica a la vista con el modelo.

Este enfoque mantiene el proyecto ordenado, escalable y fácil de entender.

3. Patrón de diseño aplicado

Además del MVC, en JavaScript se aplica el Patrón Módulo (Module Pattern).
La funcionalidad está separada en objetos:

ExcuseModel

ExcuseController

Vista

Cada módulo encapsula sus responsabilidades y evita variables globales, manteniendo el código limpio y seguro.

4. Explicación de cada archivo
index.html

Define la estructura visual: botón, contenedor de excusas, historial y referencias al JS y al CSS.

styles.css

Incluye el tema oscuro, animaciones y todo el estilo visual de la app.

app.js

Implementa el Modelo, Vista y Controlador. Maneja eventos, consume la API, actualiza la interfaz y administra el historial.

5. Flujo de ejecución

Cuando el usuario presiona “Generar excusa”:

El Controlador recibe el evento.

Solicita al Modelo una nueva excusa.

El Modelo consulta la API y devuelve el texto.

El Controlador envía esa excusa a la Vista.

La Vista muestra la excusa con animación y la agrega al historial.

El ciclo sigue el flujo natural del patrón MVC.

6. Posibles mejoras

El proyecto puede ampliarse fácilmente añadiendo:

selector de categorías de excusas

botón para copiar la excusa

descarga del historial

almacenamiento en localStorage

switch para alternar entre modo claro y oscuro
