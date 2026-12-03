import express from "express";
import maquinaRouter from "./maquinaRoutes.js";

const router = express.Router();
router.use("/maquinas", maquinaRouter);

export default router;
