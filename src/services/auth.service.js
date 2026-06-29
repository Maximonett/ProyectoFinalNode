import jwt from "jsonwebtoken";
import "dotenv/config";

// Valida las credenciales contra el usuario configurado en el .env.
// Si son correctas devuelve un Bearer token; si no, devuelve null.
export function login(email, password) {
  const validEmail = process.env.ADMIN_EMAIL;
  const validPassword = process.env.ADMIN_PASSWORD;

  if (email !== validEmail || password !== validPassword) {
    return null;
  }

  const payload = { email, role: "admin" };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });

  return token;
}
