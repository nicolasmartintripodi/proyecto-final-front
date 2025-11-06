import { useState, useEffect } from "react";
import { useChat } from "../context/ChatContext";
import profile1 from "../assets/images/profile1.jpg";
import profile2 from "../assets/images/profile2.jpg";
import profile3 from "../assets/images/profile3.jpg";

export default function Sidebar() {
  const { users, setSelectedUser } = useChat();
  const [usersToRender, setUsersToRender] = useState(users);
  const [profileImage, setProfileImage] = useState(null);

  const profileImages = {
    "": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4YreOWfDX3kK-QLAbAL4ufCPc84ol2MA8Xg&s",
    profile1: profile1,
    profile2: profile2,
    profile3: profile3,
  };

  useEffect(() => {
    const savedProfile = localStorage.getItem("profileImage");
    if (savedProfile) {
      setProfileImage(savedProfile);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      const savedProfile = localStorage.getItem("profileImage");
      setProfileImage(savedProfile);
    };

    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(() => {
      const savedProfile = localStorage.getItem("profileImage");
      if (savedProfile !== profileImage) {
        setProfileImage(savedProfile);
      }
    }, 100);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, [profileImage]);

  useEffect(() => {
    setUsersToRender(users);
  }, [users]);

  const handleChange = (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm)
    );
    setUsersToRender(result);
  };

  return (
    <div className="sidebar">
      <input
        type="text"
        placeholder="Search..."
        className="search"
        onChange={handleChange}
      />

      {usersToRender.length === 0 && (
        <p className="search-result">No search found...</p>
      )}

      <ul className="user-list">
        {usersToRender.map((user) => (
          <li
            key={user.id}
            onClick={() => setSelectedUser(user.id)}
            className="user"
          >
            <img
              className="avatar"
              src={
                profileImage && profileImages[profileImage]
                  ? profileImages[profileImage]
                  : profileImages[""]
              }
              alt={user.name}
            />
            <div className="user-info">
              <strong>
                <span
                  style={{
                    color: user.status === "online" ? "green" : "red",
                    marginRight: "3px",
                  }}
                >
                  •
                </span>
                {user.name}
              </strong>
              <small>
                {user.status === "offline" ? user.lastSeen : "online"}
              </small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
