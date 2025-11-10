import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "Preencha tudo!" });

  const exists = await User.findOne({ username });
  if (exists) return res.status(400).json({ error: "Usuário já existe!" });

  const hash = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hash });
  await user.save();
  res.json({ success: true });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ error: "Usuário ou senha inválidos" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ error: "Usuário ou senha inválidos" });

  const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET || "segredo");
  res.json({ token });
});

export default router;
