import express from "express";
import Participant from "../models/Participant.js";
import auth from "../middleware/auth.js";
import { drawSecretFriends } from "../utils/draw.js";

const router = express.Router();

// Adicionar participante (organizador)
router.post("/", auth, async (req, res) => {
  const { name, group = "default" } = req.body;
  if (!name) return res.status(400).json({ error: "Informe o nome!" });
  const exists = await Participant.findOne({ name, user: req.userId, group });
  if (exists) return res.status(400).json({ error: "Participante já existe!" });
  const p = new Participant({ name, user: req.userId, group });
  await p.save();
  res.json(p);
});

// Listar participantes
router.get("/", auth, async (req, res) => {
  const group = req.query.group || "default";
  const list = await Participant.find({ user: req.userId, group });
  res.json(list);
});

// Realizar sorteio
router.post("/draw", auth, async (req, res) => {
  const group = req.body.group || "default";
  const list = await Participant.find({ user: req.userId, group });
  if (list.length < 2) return res.status(400).json({ error: "Adicione pelo menos 2 participantes." });

  let pairs;
  try {
    pairs = drawSecretFriends(list);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }

  // Atualiza assigned de cada participante
  await Promise.all(pairs.map(async (p) => {
    await Participant.updateOne({ name: p.name, user: req.userId, group }, { assigned: p.assigned });
  }));

  res.json({ success: true });
});

// Ver amigo secreto individual (para participante)
router.get("/:name", async (req, res) => {
  const { name } = req.params;
  const p = await Participant.findOne({ name });
  if (!p) return res.status(404).json({ error: "Não encontrado" });
  if (!p.assigned) return res.status(400).json({ error: "Sorteio ainda não realizado" });
  res.json({ assigned: p.assigned });
});

export default router;
