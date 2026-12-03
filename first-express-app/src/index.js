import express from "express";
import cors from "cors";
import productRoutes from "./routes/productos/index.js";
import characterRoutes from "./routes/characters/index.js";
import maquinaRoutes from "./routes/maquinas/index.js";
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use("/api", productRoutes);
app.use("/api", characterRoutes);
app.use("/api", maquinaRoutes);

app.get("/", (req, res) => {
  res.json({ mensaje: "Servidor Express con pnpm funcionando" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
