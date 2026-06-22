import { Router } from "express";
import passport from "../config/passport";
import jwt from "jsonwebtoken";
import { addToken } from "../utils/tokenBlacklist";

const router = Router();

// LOGIN GOOGLE
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// CALLBACK
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req: any, res) => {
    const user = req.user;

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login exitoso",
      token,
      user
    });
  }
);

// LOGOUT
router.post("/logout", (req, res) => {
  const auth = req.headers.authorization;

  if (!auth) return res.status(400).json({ message: "Token requerido" });

  const token = auth.split(" ")[1];

  addToken(token);

  res.json({ message: "Logout OK" });
});

export default router;
