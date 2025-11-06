import { useState, useEffect } from "react";
import { useChat } from "../context/ChatContext";
import { Link, useNavigate } from "react-router-dom";
import background1 from "../assets/images/background1.jpg";
import background2 from "../assets/images/background2.jpg";
import background3 from "../assets/images/background3.jpg";
import background4 from "../assets/images/background4.jpg";
import profile1 from "../assets/images/profile1.jpg";
import profile2 from "../assets/images/profile2.jpg";
import profile3 from "../assets/images/profile3.jpg";

export default function Chat() {
  const [msg, setMsg] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [chatBackground, setChatBackground] = useState(null);
  const [theme, setTheme] = useState("claro");
  const [profileImage, setProfileImage] = useState(null);

  const { users, selectedUser, setUsers } = useChat();
  const user = users.find((u) => u.id === selectedUser);
  const navigate = useNavigate();

  useEffect(() => {
    const savedBackground = localStorage.getItem("chatBackground");
    const savedTheme = localStorage.getItem("theme");
    const savedProfile = localStorage.getItem("profileImage");

    if (savedBackground) {
      setChatBackground(savedBackground);
    }

    if (savedTheme) {
      setTheme(savedTheme);
    }

    if (savedProfile) {
      setProfileImage(savedProfile);
    }
  }, []);

  useEffect(() => {
    const appElement = document.querySelector(".app");
    if (appElement) {
      if (theme === "oscuro") {
        appElement.classList.add("dark-theme");
      } else {
        appElement.classList.remove("dark-theme");
      }
    }
  }, [theme]);

  const handleBackgroundChange = (event) => {
    const selectedBackground = event.target.value;
    setChatBackground(selectedBackground);
    localStorage.setItem("chatBackground", selectedBackground);
  };

  const handleThemeChange = (event) => {
    const newTheme = event.target.value;
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleProfileChange = (event) => {
    const selectedProfile = event.target.value;
    setProfileImage(selectedProfile);
    localStorage.setItem("profileImage", selectedProfile);
    window.dispatchEvent(new Event("storage"));
  };

  if (!user) {
    return (
      <div className="user-not-found">
        <p>No hay usuario seleccionado...</p>
      </div>
    );
  }

  const backgroundImages = {
    "": null,
    background1: background1,
    background2: background2,
    background3: background3,
    background4: background4,
  };

  const profileImages = {
    "": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4YreOWfDX3kK-QLAbAL4ufCPc84ol2MA8Xg&s",
    profile1: profile1,
    profile2: profile2,
    profile3: profile3,
  };

  const handleChange = (event) => {
    setMsg(event.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();

    const newMessage = {
      id: crypto.randomUUID(),
      text: msg,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedUsers = users.map((u) =>
      u.id === user.id ? { ...u, messages: [...u.messages, newMessage] } : u
    );

    setUsers(updatedUsers);
    setMsg("");
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const handleShowPopup = () => {
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      {showPopup === true && (
        <section className="cont-popup">
          <div className="popup">
            <h2>Configuración de Chat</h2>
            <h3>Cambiar tema:</h3>
            <select value={theme} onChange={handleThemeChange}>
              <option value="claro">Claro</option>
              <option value="oscuro">Oscuro</option>
            </select>
            <br></br>
            <h3>Cambiar imagen de fondo:</h3>
            <select
              value={chatBackground || ""}
              onChange={handleBackgroundChange}
            >
              <option value="">Sin fondo</option>
              <option value="background1">Imagen 1</option>
              <option value="background2">Imagen 2</option>
              <option value="background3">Imagen 3</option>
              <option value="background4">Imagen 4</option>
            </select>
            <br></br>
            <h3>Cambiar imagen de perfil:</h3>
            <select value={profileImage || ""} onChange={handleProfileChange}>
              <option value="">Por defecto</option>
              <option value="profile1">Perfil 1</option>
              <option value="profile2">Perfil 2</option>
              <option value="profile3">Perfil 3</option>
              <option value="profile4">Perfil 4</option>
            </select>
            <br></br>
            <button onClick={handleClosePopup}>Cerrar</button>
          </div>
        </section>
      )}
      <div className="chat">
        <header className="chat-header">
          <div>
            <div className="chat-user">
              <img
                src={
                  profileImage && profileImages[profileImage]
                    ? profileImages[profileImage]
                    : profileImages[""]
                }
                alt={user.name}
                className="chat-avatar"
              />
              <strong>{user.name}</strong>
              {user.lastSeen !== "" && (
                <span className="last-seen">Last seen: {user.lastSeen}</span>
              )}
            </div>
          </div>

          <div className="chat-actions">
            <button title="Camera">📷</button>
            <button title="Gallery">🖼️</button>
            <button title="Settings" onClick={handleShowPopup}>
              ⚙️
            </button>
            <Link to="/help" title="Help">
              ❓
            </Link>
            <button onClick={handleLogout}>Cerrar sesión</button>
          </div>
        </header>

        <section
          className="chat-messages"
          style={{
            backgroundImage:
              chatBackground && backgroundImages[chatBackground]
                ? `url(${backgroundImages[chatBackground]})`
                : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {user.messages.map((message) => (
            <div className="message" key={message.id}>
              <p>{message.text}</p>
              <span className="time">{message.time}</span>
            </div>
          ))}
        </section>

        <footer className="chat-footer">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter text here..."
              onChange={handleChange}
              value={msg}
            />
            <button>➤</button>
          </form>
        </footer>
      </div>
    </>
  );
}
