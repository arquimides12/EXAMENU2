import jwt from "jsonwebtoken";
import { tokenBlacklist } from "../utils/tokenBlacklist";

export function verifyToken(req: any, res: any, next: any) {
  const auth = req.headers.authorization;

  if (!auth) return res.status(401).json({ message: "No token" });

  const token = auth.split(" ")[1];

  if (tokenBlacklist.has(token)) {
    return res.status(401).json({ message: "Token invalidado" });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET!);
    next();
  } catch {
    res.status(401).json({ message: "Token inválido" });
  }
}