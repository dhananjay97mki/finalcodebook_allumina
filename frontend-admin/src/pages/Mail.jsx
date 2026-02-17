import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Mail.css";

const Mail = () => {
  const navigate = useNavigate();

  const [mode, setMode] = useState("single");
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  // 🔒 NEW STATES
  const [isSending, setIsSending] = useState(false);
  const [fileUploaded, setFileUploaded] = useState(false);

  // ================= SEND MAIL =================
  const sendMail = async () => {
    if (isSending) return; // 🔥 PREVENT DOUBLE CLICK

    try {
      setIsSending(true);
      setStatus("⏳ Sending emails, please wait...");

      const token = localStorage.getItem("adminToken");
      const formData = new FormData();

      formData.append("mode", mode);
      formData.append("to", to);
      formData.append("subject", subject);
      formData.append("message", message);
      if (file) formData.append("file", file);

      const res = await axios.post(
        "http://localhost:5000/api/admin/send-mail",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setStatus(res.data.message);
    } catch {
      setStatus("❌ Mail sending failed");
    } finally {
      setIsSending(false);
    }
  };

  // ================= BULK USER REGISTER =================
  const uploadExcelAndRegister = async () => {
    if (!file) {
      setStatus("❌ Please select an Excel file");
      return;
    }

    try {
      setIsSending(true);
      setStatus("⏳ Uploading Excel & registering users...");

      const token = localStorage.getItem("adminToken");
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(
        "http://localhost:5000/api/admin/bulk-users",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setFileUploaded(true);
      setStatus(res.data.message);
    } catch {
      setStatus("❌ Bulk user upload failed");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="mail-bg">
        <div className="mail-container">
          <button
            className="close-mail-page"
            onClick={() => navigate("/dashboard")}
          >
            ×
          </button>

          <h2>Bulk Email Sender</h2>

          {/* MODE */}
          <div className="mode">
            <label>
              <input
                type="radio"
                checked={mode === "single"}
                onChange={() => setMode("single")}
                disabled={isSending}
              />
              Single
            </label>

            <label>
              <input
                type="radio"
                checked={mode === "multiple"}
                onChange={() => setMode("multiple")}
                disabled={isSending}
              />
              Multiple
            </label>
          </div>

          <input
            type="text"
            placeholder="Recipient Email"
            disabled={mode === "multiple" || isSending}
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />

          {mode === "multiple" && (
            <input
              type="file"
              accept=".xlsx"
              disabled={isSending}
              onChange={(e) => {
                setFile(e.target.files[0]);
                setFileUploaded(false);
              }}
            />
          )}

          <input
            type="text"
            placeholder="Subject"
            disabled={isSending}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <textarea
            placeholder="Message"
            rows="6"
            disabled={isSending}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          {/* 🔵 SEND MAIL BUTTON */}
          <button
            className="send-btn"
            onClick={sendMail}
            disabled={isSending}
            style={{ opacity: isSending ? 0.6 : 1 }}
          >
            {isSending ? "SENDING..." : "SEND MAIL"}
          </button>

          {/* 🟢 UPLOAD BUTTON */}
          {mode === "multiple" && (
            <button
              className="send-btn"
              style={{
                background: fileUploaded ? "#16a34a" : "#22c55e",
                marginTop: "10px",
                opacity: isSending ? 0.6 : 1,
              }}
              disabled={isSending}
              onClick={uploadExcelAndRegister}
            >
              {fileUploaded
                ? "✔ Excel Uploaded Successfully"
                : "Upload Excel & Auto-Register Users"}
            </button>
          )}

          {status && <p className="status">{status}</p>}
        </div>
      </div>
    </>
  );
};

export default Mail;
