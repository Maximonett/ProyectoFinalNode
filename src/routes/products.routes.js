import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
} from "../controllers/products.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

// Se monta en index.js bajo el prefijo "/api/products".
router.get("/", getAllProducts); // GET /api/products (público)
router.get("/:id", getProductById); // GET /api/products/:id (público)
router.post("/create", authMiddleware, createProduct); // POST /api/products/create (protegido)
router.delete("/:id", authMiddleware, deleteProduct); // DELETE /api/products/:id (protegido)

export default router;
