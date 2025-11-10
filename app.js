import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import participantRoutes from "./routes/participant.js";

const app = express();
app.use(cors());
app.use(express.json());

connectDB().then(() => console.log("MongoDB conectado!"));

app.use("/api/auth", authRoutes);
app.use("/api/participant", participantRoutes);

app.get("/", (_, res) => res.send("API Amigo Secreto funcionando!"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("Servidor iniciado na porta " + PORT));
