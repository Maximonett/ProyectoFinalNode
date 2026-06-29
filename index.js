import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import "dotenv/config";
import productsRouter from "./src/routes/products.routes.js";
import authRouter from "./src/routes/auth.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Habilita peticiones de origen cruzado (CORS) para los frontends de la empresa.
app.use(cors());

// Interpreta los body de las peticiones en formato JSON.
app.use(bodyParser.json());

// Ruta de prueba para verificar que el servidor responde.
app.get("/", (req, res) => {
  res.status(200).json({ message: "API REST de productos funcionando" });
});

// Rutas de la aplicación.
app.use("/api/products", productsRouter);
app.use("/auth", authRouter);

// Middleware para rutas desconocidas: devuelve 404.
app.use((req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
