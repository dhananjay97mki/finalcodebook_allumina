const express = require("express");
const XLSX = require("xlsx");
const multer = require("multer");
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const User = require("../models/User");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post(
  "/bulk-users",
  protect,
  admin,
  upload.single("file"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "❌ Excel file required" });
      }

      const workbook = XLSX.readFile(req.file.path);
      const sheet = XLSX.utils.sheet_to_json(
        workbook.Sheets[workbook.SheetNames[0]]
      );

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      let created = 0;

      for (const rawRow of sheet) {
        // 🔥 NORMALIZE EXCEL HEADERS
        const row = {
          Name: rawRow.Name || rawRow.name,
          Email: rawRow.Email || rawRow.email,
          college: rawRow.college || rawRow.College,
          enrollmentNumber:
            rawRow.enrollmentNumber ||
            rawRow.enrollment ||
            rawRow.Enrollment,
          graduationYear:
            rawRow.graduationYear ||
            rawRow.graduatio || // typo handled
            rawRow["Graduation Year"] ||
            rawRow.Year,
          course: rawRow.course || rawRow.Course,
        };

        if (!row.Email || !row.Name) continue;

        const exists = await User.findOne({ email: row.Email });
        if (exists) continue;

        const signupToken = crypto.randomBytes(32).toString("hex");

        // ✅ CREATE USER
        await User.create({
          name: row.Name,
          email: row.Email,
          password: "TEMP",
          role: "student",
          status: "approved",
          isActive: false,
          signupToken,
          collegeName: row.college || "",
          enrollmentNumber: row.enrollmentNumber || "",
          graduationYear: row.graduationYear || "",
          course: row.course || "",
        });

        // 📧 PROFESSIONAL, NON-SPAM SIGNUP MAIL
        await transporter.sendMail({
          from: `"Priyadarshini Alumni Portal" <${process.env.EMAIL_USER}>`,
          to: row.Email,
          replyTo: process.env.EMAIL_USER,
          subject: "Complete Your Signup – Alumina Portal",

          // ✅ TEXT FALLBACK (VERY IMPORTANT)
          text: `Hello ${row.Name},

You are invited to join the Priyadarshini Alumni Portal.

Complete your signup using this link:
http://localhost:5174/signup?token=${signupToken}

This link is unique and secure.`,

          // ✅ HTML VERSION
          html: `
            <div style="font-family: Arial, sans-serif; line-height:1.6;">
              <p>Hello <b>${row.Name}</b>,</p>

              <p>
                You are invited to join the
                <b>Priyadarshini Alumni Portal</b>.
              </p>

              <p>Click below to complete your signup:</p>

              <p>
                <a
                  href="http://localhost:5174/signup?token=${signupToken}"
                  style="
                    display:inline-block;
                    padding:10px 16px;
                    background:#2563eb;
                    color:#ffffff;
                    text-decoration:none;
                    border-radius:6px;
                    font-weight:bold;
                  "
                >
                  Complete Signup
                </a>
              </p>

              <p style="font-size:13px;color:#555;">
                This link is unique and secure.
              </p>
            </div>
          `,
        });

        created++;
      }

      res.json({
        message: `✅ ${created} user(s) created and invitation emails sent`,
      });
    } catch (err) {
      console.error("Bulk Upload Error:", err);
      res.status(500).json({ message: "❌ Bulk upload failed" });
    }
  }
);

module.exports = router;
