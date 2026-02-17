const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },

    signupToken: String,
    isActive: { type: Boolean, default: false },

    profileImage: String,

    country: String,
    state: String,
    city: String,

    role: {
      type: String,
      enum: ["student", "alumni", "admin"],
      default: "student",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    collegeName: String,
    enrollmentNumber: String,
    graduationYear: String,
    course: String,

    company: String,
    jobRole: String,

    location: {
      lat: Number,
      lng: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
