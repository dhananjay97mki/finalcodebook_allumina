import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "./ChatBox.css";

const socket = io("http://localhost:5000");

const ChatBox = ({ currentUser, selectedUser, onClose }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("join", currentUser._id);

    socket.on("receiveMessage", (data) => {
      if (
        (data.sender === selectedUser._id &&
          data.receiver === currentUser._id) ||
        (data.sender === currentUser._id &&
          data.receiver === selectedUser._id)
      ) {
        setMessages((prev) => [...prev, data]);
      }
    });

    return () => socket.off("receiveMessage");
  }, [selectedUser, currentUser]);

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("privateMessage", {
      sender: currentUser._id,
      receiver: selectedUser._id,
      text: message,
    });

    setMessage("");
  };

  return (
    <div className="chat-box">
      <div className="chat-header">
        {selectedUser.name}
        <button onClick={onClose}>✖</button>
      </div>

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={
              msg.sender === currentUser._id ? "self" : "other"
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default ChatBox;
