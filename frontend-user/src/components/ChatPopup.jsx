import React, { useEffect, useState } from "react";
import axios from "axios";
import ChatBox from "./ChatBox";
import "./ChatPopup.css";

const ChatPopup = ({ currentUser }) => {
  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    if (!open) return;

    const token =
      localStorage.getItem("userToken") ||
      localStorage.getItem("adminToken");

    axios
      .get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) =>
        setUsers(res.data.filter((u) => u._id !== currentUser._id))
      );
  }, [open, currentUser]);

  return (
    <>
      {/* 💬 BUTTON */}
      <button className="chat-toggle-btn" onClick={() => setOpen(!open)}>
        💬 Chat
      </button>

      {/* POPUP */}
      {open && (
        <div className="chat-popup">
          {!selectedUser ? (
            <>
              <h4>Select User</h4>

              <select
                onChange={(e) =>
                  setSelectedUser(
                    users.find((u) => u._id === e.target.value)
                  )
                }
              >
                <option value="">-- Choose --</option>
                {users.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </>
          ) : (
            <ChatBox
              currentUser={currentUser}
              selectedUser={selectedUser}
              onClose={() => setSelectedUser(null)}
            />
          )}
        </div>
      )}
    </>
  );
};

export default ChatPopup;
