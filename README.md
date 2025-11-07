# Clon de WhatsApp - Proyecto React

Un chat web inspirado en WhatsApp, construido con React. Permite chatear con varios usuarios, personalizar la interfaz y guardar tus conversaciones localmente.

## ¿Qué hace esta aplicación?

Esta es una aplicación de chat que funciona en tu navegador. Básicamente, te permite:

- Iniciar sesión con una contraseña
- Ver una lista de usuarios con los que puedes chatear
- Enviar y recibir mensajes
- Personalizar el tema (claro u oscuro)
- Cambiar la imagen de fondo del chat
- Cambiar tu foto de perfil
- Todo se guarda automáticamente en tu navegador

Es como tener un mini WhatsApp en el navegador, sin necesidad de instalar nada adicional.

## Requisitos previos

Antes de empezar, necesitas tener instalado:

- **Node.js** (versión 16 o superior)
- **npm** (normalmente viene con Node.js)

¿No los tienes? Puedes descargarlos desde [nodejs.org](https://nodejs.org/)

## Instalación

Sigue estos pasos para poner el proyecto en marcha:

1. **Clona o descarga el proyecto** en tu computadora

2. **Abre una terminal** en la carpeta del proyecto

3. **Instala las dependencias** ejecutando:

   ```bash
   npm install
   ```

   Esto instalará todas las librerías que necesita el proyecto para funcionar (como React, React Router, etc.)

## Cómo correr el proyecto

Una vez instaladas las dependencias, simplemente ejecuta:

```bash
npm run dev
```

Esto iniciará el servidor de desarrollo. Verás algo como:

```
  VITE v7.1.6  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Abre tu navegador y ve a **http://localhost:5173/** (o el puerto que te indique la terminal).

¡Listo! Ya deberías ver la pantalla de login.

## Contraseña de acceso

Para entrar al chat, usa esta contraseña:

```
pepe123
```

## Funcionalidades implementadas

### Sistema de autenticación

- Pantalla de login con validación de contraseña
- Protección de rutas: solo puedes acceder al chat si estás logueado
- La sesión se mantiene al recargar la página

### Chat funcional

- Lista de usuarios en el sidebar izquierdo
- Búsqueda de usuarios por nombre
- Selección de usuario para ver su conversación
- Envío de mensajes con timestamps
- Los mensajes se guardan automáticamente

### Sistema de configuración

Accede desde el botón de configuración en la barra superior:

- **Tema claro/oscuro**: Cambia entre modo claro y oscuro
- **Imagen de fondo**: Elige entre 4 fondos diferentes para personalizar el área de mensajes
- **Imagen de perfil**: Selecciona tu avatar entre varias opciones

Todas estas configuraciones se guardan y se mantienen cuando recargas la página.

### Persistencia de datos

- Todos los mensajes se guardan en el navegador (localStorage)
- Los usuarios y sus conversaciones persisten entre sesiones
- No pierdes información al cerrar y abrir el navegador

### Diseño responsive

- La interfaz se adapta a diferentes tamaños de pantalla
- Funciona tanto en escritorio como en móvil

## Estructura del proyecto

```
src/
├── assets/           # Imágenes (logos, fondos, perfiles)
├── components/       # Componentes reutilizables
│   ├── Chat.jsx      # Área principal del chat
│   ├── Sidebar.jsx   # Lista de usuarios
│   └── ProtectedRoute.jsx  # Protección de rutas
├── context/          # Estado global (ChatContext)
├── router/          # Configuración de rutas
├── views/           # Páginas principales
│   ├── Login.jsx    # Pantalla de login
│   ├── Messages.jsx # Vista del chat completo
│   ├── Help.jsx     # Página de ayuda/documentación
│   └── NotFound.jsx # Página 404
└── index.css        # Estilos globales
```

## Comandos disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye el proyecto para producción
- `npm run preview` - Previsualiza la versión de producción
- `npm run lint` - Revisa el código en busca de errores

## Tecnologías utilizadas

- **React** - Biblioteca para crear interfaces de usuario
- **React Router** - Navegación entre páginas
- **Vite** - Herramienta para compilar y desarrollar rápido
- **CSS** - Estilos personalizados con soporte para tema oscuro
- **LocalStorage** - Para guardar datos localmente

## Notas importantes

- Los datos se guardan en el navegador, no en un servidor
- Si limpias los datos del navegador, perderás las conversaciones
- La contraseña está en el código (solo para desarrollo)
- Este es un proyecto de aprendizaje, no está listo para producción

## Problemas

Si algo no funciona:

1. Asegúrate de tener Node.js instalado: `node --version`
2. Verifica que instalaste las dependencias: `npm install`
3. Revisa que el puerto 5173 no esté ocupado
4. Mira la consola del navegador para ver errores

## Necesitas más ayuda

Dentro de la aplicación hay una página de ayuda (`/help`) que explica en detalle cómo funciona todo.

---

**¡Disfruta chateando!**
