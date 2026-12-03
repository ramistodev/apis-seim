import express from "express";
const router = express.Router();

// Ruta para obtener todos los productos
router.get("/", (req, res) => {
  const nombre = req.query.nombre;
  const precio = req.query.precio;

  if (nombre && precio) {
    res.json({
      mensaje: `Obteniendo productos con nombre: ${nombre} y precio: ${precio}`,
    });
  } else if (nombre) {
    res.json({ mensaje: `Obteniendo productos con nombre: ${nombre}` });
  } else if (precio) {
    res.json({ mensaje: `Obteniendo productos con precio: ${precio}` });
  } else {
    res.json({ mensaje: "Obteniendo todos los productos" });
  }
});

router.get("/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  res.json({ mensaje: `Obteniendo producto con nombre: ${nombre}` });
});

router.post("/", (req, res) => {
  const { nombre, precio } = req.body;
  res.json({
    mensaje: `Creando producto con nombre: ${nombre} y precio: ${precio}`,
  });
});

router.put("/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  const { precio } = req.body;
  res.json({
    mensaje: `Actualizando producto con nombre: ${nombre} y nuevo precio: ${precio}`,
  });
});

export default router;
