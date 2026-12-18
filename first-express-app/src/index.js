import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import productRoutes from "./routes/productos/index.js";
import characterRoutes from "./routes/characters/index.js";
import maquinaRoutes from "./routes/maquinas/index.js";

const app = express();
const PORT = process.env.PORT || 3000;
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const vistaDirectory = path.join(currentDirectory, "routes", "vista");
const createDirectory = path.join(vistaDirectory, "routes", "crear");

app.use(express.json());
app.use(cors());
app.use("/api", productRoutes);
app.use("/api", characterRoutes);
app.use("/api", maquinaRoutes);
app.use("/vista", express.static(vistaDirectory));
app.use("/crear", express.static(createDirectory));

app.get("/", (req, res) => {
  res.json({ mensaje: "Servidor Express con pnpm funcionando" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
