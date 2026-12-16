import express from "express";
import { pool } from "./database/connection.js";
import languagesRoutes from "./routes/languagesRoutes.js";
import decksRoutes from "./routes/decksRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import usersRoutes from "./routes/usersRoutes.js";
import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

app.use("/api/languages", languagesRoutes);

app.use("/api/decks", decksRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/users", usersRoutes);

app.get("/api/health", (_req, res) => {
    res.status(200).json({
        status: "ok",
        service: "language-tool"
    });
});

app.get("/api/health/database", async (_req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            status: "ok",
            database: "connected"
        });
    } catch (error) {
        console.error("Database health check failed:", error);

        res.status(503).json({
            status: "error",
            database: "unavailable"
        });
    }
});

export default app;