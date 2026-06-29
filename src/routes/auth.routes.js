import { Router } from "express";
import { login } from "../controllers/auth.controller.js";

const router = Router();

// Se monta en index.js bajo el prefijo "/auth".
router.post("/login", login); // POST /auth/login

export default router;
