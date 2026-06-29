import * as authService from "../services/auth.service.js";

// POST /auth/login -> valida credenciales y devuelve un Bearer token.
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email y password son requeridos" });
    }

    const token = authService.login(email, password);

    if (!token) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    res.status(200).json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al iniciar sesión" });
  }
};
