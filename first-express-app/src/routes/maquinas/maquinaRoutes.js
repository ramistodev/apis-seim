import express from "express";
import { Machine } from "./machine.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(Machine.machineJson);
});

router.get("/identificacion", (req, res) => {
  const { identificador, nombre } = Machine.machineJson.maquina;
  res.json({ identificador, nombre });
});

router.get("/ubicacion", (req, res) => {
  res.json({ ubicacion: Machine.machineJson.maquina.ubicacion });
});

router.get("/estado", (req, res) => {
  res.json({ estado: Machine.machineJson.maquina.estado });
});

router.get("/ultima-actualizacion", (req, res) => {
  res.json({
    ultima_actualizacion: Machine.machineJson.maquina.ultima_actualizacion,
  });
});

router.get("/pago", (req, res) => {
  res.json(Machine.machineJson.maquina.pago);
});

router.get("/pago/monedas", (req, res) => {
  res.json({
    monedas_aceptadas: Machine.machineJson.maquina.pago.monedas_aceptadas,
  });
});

router.get("/pago/billetes", (req, res) => {
  res.json({
    billetes_aceptados: Machine.machineJson.maquina.pago.billetes_aceptados,
  });
});

router.get("/pago/:metodo", (req, res) => {
  const metodo = req.params.metodo.toLowerCase();
  const metodosPago = Machine.machineJson.maquina.pago;

  if (!["efectivo", "tarjeta", "contactless"].includes(metodo)) {
    return res.status(404).json({ error: "Método de pago no encontrado" });
  }

  res.json({ metodo, habilitado: metodosPago[metodo] });
});

router.get("/inventario", (req, res) => {
  res.json(Machine.machineJson.maquina.inventario);
});

router.get("/inventario/sin-stock", (req, res) => {
  const productos = Machine.machineJson.maquina.inventario.filter(
    ({ stock_actual }) => stock_actual === 0,
  );
  res.json(productos);
});

router.get("/inventario/disponibles", (req, res) => {
  const productos = Machine.machineJson.maquina.inventario.filter(
    ({ stock_actual }) => stock_actual > 0,
  );
  res.json(productos);
});

router.get("/inventario/categoria/:categoria", (req, res) => {
  const categoria = req.params.categoria.toLowerCase();
  const productos = Machine.machineJson.maquina.inventario.filter(
    ({ producto }) => producto.categoria.toLowerCase() === categoria,
  );
  res.json(productos);
});

router.get("/inventario/:codigo", (req, res) => {
  const producto = Machine.machineJson.maquina.inventario.find(
    ({ producto }) => producto.codigo === req.params.codigo,
  );

  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  res.json(producto);
});

router.post("/producto", (req, res) => {
  const { producto, stock_actual, stock_maximo } = req.body;
  if (
    !producto ||
    stock_actual === undefined ||
    stock_actual === null ||
    stock_maximo === undefined ||
    stock_maximo === null
  ) {
    return res.status(400).json({ error: "Faltan datos del producto" });
  }

  const { codigo, nombre, categoria, precio, moneda } = producto;
  if (!codigo || !nombre || !categoria || !precio || !moneda) {
    return res.status(400).json({ error: "Faltan datos del producto" });
  }

  const nuevoProducto = {
    producto: {
      codigo,
      nombre,
      categoria,
      precio,
      moneda,
    },
    stock_actual,
    stock_maximo,
  };

  for (const product of Machine.machineJson.maquina.inventario) {
    if (product.producto.codigo === nuevoProducto.producto.codigo) {
      return res.status(400).json({ error: "El producto con aquel codigo ya existe" });
    }
  }

  Machine.machineJson.maquina.inventario.push(nuevoProducto);

  res.json({
    info: {
      productos_totales: Machine.machineJson.maquina.inventario.length,
    },
    agregado: nuevoProducto,
  });
});

router.patch("/producto", (req, res) => {
  const { modoPago } = req.query;
  const { habilitado } = req.body;

  if (typeof modoPago !== "string") {
    return res.status(400).json({ error: "Debes indicar el modo de pago" });
  }

  const modo = modoPago.toLowerCase();
  if (!["efectivo", "tarjeta", "contactless"].includes(modo)) {
    return res.status(404).json({ error: "Método de pago no encontrado" });
  }

  if (typeof habilitado !== "boolean") {
    return res.status(400).json({ error: "habilitado debe ser true o false" });
  }

  Machine.machineJson.maquina.pago[modo] = habilitado;

  res.json({
    info: {
      modo_pago: modo,
      habilitado: habilitado,
    },
    [modo]: Machine.machineJson.maquina.pago[modo],
  });
});

router.get("/:identificador", (req, res) => {
  if (
    req.params.identificador.toString().toLowerCase() !==
    Machine.machineJson.maquina.identificador.toString().toLowerCase()
  ) {
    return res.status(404).json({ error: "Máquina no encontrada" });
  }

  res.json(Machine.machineJson);
});

export default router;
