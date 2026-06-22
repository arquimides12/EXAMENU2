import express from "express";
import cors from "cors";
import passport from "./config/passport";

import authRoutes from "./routes/auth.routes";
import filmRoutes from "./routes/film.routes";

import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// rutas
app.use("/auth", authRoutes);
app.use("/films", filmRoutes);

// errores
app.use(errorHandler);

export default app;