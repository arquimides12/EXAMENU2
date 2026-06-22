import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { tokenBlacklist } from "../utils/tokenBlacklist";

const SECRET = "secret";

export class AuthController {

  static login(req: Request, res: Response) {
    const { email } = req.body;

    const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });

    res.json({ token });
  }

  static logout(req: Request, res: Response) {
    const token = req.headers.authorization?.split(" ")[1];

    if (token) {
      tokenBlacklist.add(token);
    }

    res.json({ message: "Logged out" });
  }
}