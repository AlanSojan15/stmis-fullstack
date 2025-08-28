import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import pool from "./db.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", req.headers.origin); 
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Credentials", "true");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(), "server", "uploads")));


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(process.cwd(), "server", "uploads");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const safe = file.originalname.replace(/[^a-zA-Z0-9.\-]/g, "_");
    cb(null, Date.now() + "_" + safe);
  }
});
const upload = multer({ storage });


const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: "alansojan18@gmail.com",
    pass: "alansojan12345"
  }
});



app.get("/api", (req, res) => {
  res.json({ message: "STMIS API running successfully" });
});


app.post("/api/users", upload.single("avatar"), async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    if (!name || !email) return res.status(400).json({ error: "name and email are required" });

    const avatar_path = req.file ? `/uploads/${req.file.filename}` : null;

    const [result] = await pool.execute(
      "INSERT INTO users (name, email, phone, avatar_path) VALUES (?, ?, ?, ?)",
      [name, email, phone || null, avatar_path]
    );
    const id = result.insertId;

    
    await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: email,
      subject: "STMIS Registration Successful",
      html: `<h2>Welcome, ${name}!</h2><p>Your registration was successful.</p>`,
    });

    const [rows] = await pool.execute("SELECT * FROM users WHERE id = ?", [id]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


app.get("/api/users", async (req, res) => {
  const [rows] = await pool.execute("SELECT * FROM users ORDER BY id DESC");
  console.log("Fetched users:", rows);
  res.json(rows);
});


app.listen(PORT, () => {
  console.log(`STMIS API running at http://localhost:${PORT}/api`);
});
