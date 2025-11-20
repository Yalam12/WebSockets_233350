# README

## Proyecto de Chat con Socket.IO  
Presentado por: Jesús Yalam Guzmán Villa

### Descripción General  
Este proyecto es una extensión del demo de WebSockets visto en clase. El objetivo de la asignación consistía en agregar una funcionalidad adicional utilizando Socket.IO y documentar su funcionamiento.  
La mejora implementada consiste en integrar un sistema de usuarios en línea, notificaciones de conexión/desconexión y un indicador en tiempo real que muestra cuando un usuario está escribiendo.

### Funcionalidad Agregada  
Se implementaron tres mejoras principales:

1. Notificación cuando un usuario se conecta o se desconecta.
2. Lista dinámica de usuarios en línea que se actualiza en tiempo real.
3. Indicador de escritura que muestra el mensaje "usuario está escribiendo" para los demás participantes del chat.

Estas características permiten mejorar la interacción y dar una experiencia más completa similar a aplicaciones modernas de mensajería.

### Tecnologías Utilizadas  
- Node.js  
- Express  
- Socket.IO  
- HTML, CSS y JavaScript del lado del cliente  

### Estructura del Proyecto

```
/public
    index.html
    client.js
index.js
package.json
```

### Instalación y Ejecución

1. Instalar dependencias dentro de la carpeta del proyecto:
   npm install

2. Ejecutar el servidor:
   node index.js

3. Abrir el cliente en un navegador web:
   http://localhost:3000

4. Para probar múltiples usuarios, abrir varias pestañas o ventanas del navegador.

### Descripción Técnica

El servidor registra a los usuarios conectados mediante su socket.id y administra la lista de usuarios activos. Cada vez que un usuario se conecta o se desconecta, el servidor envía un mensaje a todos los clientes para actualizar la interfaz.

Además, se utiliza un evento adicional para enviar la información de escritura en tiempo real, notificando a los demás participantes cuando un usuario está escribiendo un mensaje.

### Conclusión  
El proyecto cumple con la consigna de agregar una funcionalidad extra al demo original, integrando características adicionales que enriquecen la experiencia del usuario. La implementación permite comprender el manejo de eventos en tiempo real mediante WebSockets y el uso práctico de Socket.IO.
