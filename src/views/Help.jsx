import { Link } from "react-router-dom";

const Help = () => {
  return (
    <main className="help-page">
      <h1>Ayuda y Documentación</h1>

      <section>
        <h2>Cómo funciona el chat</h2>
        <p>
          Esta aplicación funciona de manera similar a WhatsApp, pero desde el
          navegador. A continuación se explica su flujo principal:
        </p>

        <h3>Inicio de sesión</h3>
        <p>
          En la pantalla de login se solicita una contraseña. Si es correcta, la
          aplicación la guarda en el almacenamiento local (localStorage) y te
          redirige directamente al chat.
        </p>

        <h3>Estructura principal</h3>
        <ul>
          <li>
            <strong>Barra lateral izquierda:</strong> muestra la lista de
            usuarios, con buscador incluido. En cada usuario se ve su nombre, si
            está conectado (online/offline) y la última vez que se lo vio
            activo.
          </li>
          <li>
            <strong>Zona central:</strong> contiene la conversación con el
            usuario seleccionado.
          </li>
        </ul>

        <h3>Funciones del chat</h3>
        <ul>
          <li>
            <strong>Elegir un usuario:</strong> al hacer clic en la barra
            lateral se abre la conversación correspondiente.
          </li>
          <li>
            <strong>Enviar mensajes:</strong> el formulario en la parte inferior
            permite enviar mensajes. Estos se guardan en el estado del usuario y
            también en el localStorage para mantener la persistencia.
          </li>
          <li>
            <strong>Guardado automático:</strong> tanto los usuarios como los
            mensajes se almacenan localmente para no perderlos al recargar la
            página.
          </li>
        </ul>

        <h3>Configuración (modal)</h3>
        <ul>
          <li>
            <strong>Tema claro/oscuro:</strong> permite alternar entre los dos
            modos de color.
          </li>
          <li>
            <strong>Imagen de fondo:</strong> se puede elegir entre cuatro
            fondos distintos para personalizar el área de mensajes.
          </li>
          <li>
            <strong>Imagen de perfil:</strong> ofrece varias opciones para
            elegir un avatar, que se mostrará tanto en la parte superior como en
            la lista lateral.
          </li>
        </ul>

        <h3>Manejo del estado</h3>
        <ul>
          <li>
            <strong>Context API:</strong> el contexto global (
            <em>ChatContext</em>) administra los usuarios y la selección del
            chat activo.
          </li>
          <li>
            <strong>LocalStorage:</strong> se utiliza para guardar usuarios,
            mensajes, tema, fondo e imagen de perfil.
          </li>
          <li>
            <strong>Hooks:</strong> se usan <em>useState</em> y{" "}
            <em>useEffect</em> para manejar estados locales y efectos
            secundarios.
          </li>
        </ul>

        <h3>Navegación</h3>
        <p>
          La navegación se realiza con React Router. Solo se puede acceder al
          chat si hay una sesión activa.
        </p>
      </section>

      <section>
        <h2>Tecnologías utilizadas</h2>

        <h3>Frontend</h3>
        <ul>
          <li>
            <strong>React</strong>{" "}
          </li>
          <li>
            <strong>React DOM</strong>
          </li>
        </ul>

        <h3>Routing y navegación</h3>
        <ul>
          <li>
            <strong>React Router DOM </strong> gestiona las rutas, protege
            secciones y permite navegar de forma programática.
          </li>
        </ul>

        <h3>Build y desarrollo</h3>
        <ul>
          <li>
            <strong>Vite:</strong> herramienta para compilar el proyecto y
            ofrecer un entorno de desarrollo rápido.
          </li>
        </ul>

        <h3>Almacenamiento</h3>
        <ul>
          <li>
            <strong>LocalStorage API:</strong> se usa para guardar los datos
            localmente en el navegador.
          </li>
        </ul>

        <h3>Estilos</h3>
        <ul>
          <li>
            <strong>CSS personalizado:</strong> los estilos se escribieron a
            mano, con soporte para modo claro y oscuro.
          </li>
        </ul>

        <h3>Estructura del proyecto</h3>
        <ul>
          <li>
            <strong>Context API:</strong> manejo centralizado del estado
            (usuarios y chat activo).
          </li>
          <li>
            <strong>Componentes funcionales con Hooks:</strong> se utilizan{" "}
            <em>useState</em>, <em>useEffect</em> y <em>useContext</em>.
          </li>
          <li>
            <strong>Arquitectura modular:</strong> el código se organiza en
            componentes, vistas, contexto y utilidades para facilitar el
            mantenimiento.
          </li>
        </ul>
      </section>

      <section>
        <h2>Ideas para mejoras futuras</h2>

        <h3>Nuevas funcionalidades</h3>
        <ul>
          <li>
            <strong>Multimedia:</strong> soporte para enviar imágenes, videos,
            documentos y audios.
          </li>
          <li>
            <strong>Chats grupales:</strong> opción de crear y administrar
            grupos.
          </li>
          <li>
            <strong>Estados y notas de voz:</strong> posibilidad de publicar
            estados o grabar mensajes de voz.
          </li>
          <li>
            <strong>Notificaciones:</strong> alertas push cuando llegan nuevos
            mensajes.
          </li>
          <li>
            <strong>Búsqueda de mensajes:</strong> un buscador dentro de cada
            conversación.
          </li>
          <li>
            <strong>Emojis y stickers:</strong> integración completa para
            mejorar la experiencia de chat.
          </li>
        </ul>
      </section>

      <p>
        <Link to="/chat">Volver al chat</Link>
      </p>
    </main>
  );
};

export default Help;
