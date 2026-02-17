const express = require("express");
const nodemailer = require("nodemailer");
const multer = require("multer");
const XLSX = require("xlsx");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/send-mail",
  protect,
  admin,
  upload.single("file"),
  async (req, res) => {
    const { mode, to, subject, message } = req.body;

    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      // ✅ SINGLE MAIL (NO CHANGE)
      if (mode === "single") {
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to,
          subject,
          text: message,
        });
      }

      // ✅ BULK MAIL WITH TEMPLATE AUTOMATION (FIX)
      if (mode === "multiple" && req.file) {
        const workbook = XLSX.readFile(req.file.path);
        const sheet = XLSX.utils.sheet_to_json(
          workbook.Sheets[workbook.SheetNames[0]]
        );

        for (const row of sheet) {
          if (!row.Email || !row.Name) continue;

          // 🔥 PERSONALIZED MESSAGE
          const personalizedMessage = message
            .replace(/{{name}}/gi, row.Name)
            .replace(/{{college}}/gi, row.college || "")
            .replace(/{{course}}/gi, row.course || "")
            .replace(/{{year}}/gi, row.graduationYear || "");

          await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: row.Email,
            subject,
            text: personalizedMessage,
          });
        }
      }

      res.json({ message: "✅ Personalized emails sent successfully" });
    } catch (error) {
      console.error("Mail Error:", error);
      res.status(500).json({ message: "❌ Email sending failed" });
    }
  }
);

module.exports = router;
