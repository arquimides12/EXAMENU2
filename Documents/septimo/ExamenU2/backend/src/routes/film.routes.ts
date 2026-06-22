import { Router } from "express";
import { FilmController } from "../controllers/film.controller";
import { verifyToken } from "../middlewares/auth.middleware";

const router = Router();

router.get("/", verifyToken, FilmController.getAll);
router.get("/:id", verifyToken, FilmController.getById);
router.post("/", verifyToken, FilmController.create);
router.put("/:id", verifyToken, FilmController.update);
router.delete("/:id", verifyToken, FilmController.delete);

export default router;