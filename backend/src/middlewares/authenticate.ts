import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { authConfig } from "../config/auth.js";
import { pool } from "../database/connection.js";

declare global {
    namespace Express {
        interface Request {
            userId?: number;
        }
    }
}

export async function authenticate(req: Request, res: Response, next: NextFunction): Promise<void> {
    const authorization = req.headers.authorization;
    const tokenMatch = authorization?.match(/^Bearer\s+(\S+)$/i);

    if (!tokenMatch) {
        res.status(401).json({ message: "Authentication required." });
        return;
    }

    let userId: number;

    try {
        const decoded = jwt.verify(tokenMatch[1], authConfig.jwtSecret, {
            algorithms: [authConfig.jwtAlgorithm]
        });

        if (typeof decoded === "string" || typeof decoded.sub !== "string" || !/^\d+$/.test(decoded.sub) || typeof decoded.exp !== "number") {
            res.status(401).json({ message: "Invalid token." });
            return;
        }

        userId = Number(decoded.sub);

        if (!Number.isInteger(userId) || userId <= 0 || userId > 2147483647) {
            res.status(401).json({ message: "Invalid token." });
            return;
        }
    } catch {
        res.status(401).json({ message: "Invalid or expired token." });
        return;
    }

    try {
        const result = await pool.query(`
            SELECT id
            FROM users
            WHERE id = $1 AND is_active = TRUE
        `, [userId]);

        if (result.rows.length === 0) {
            res.status(401).json({ message: "User unavailable." });
            return;
        }

        req.userId = userId;
    } catch (error) {
        console.error("Failed to authenticate request:", error);
        res.status(500).json({ message: "Failed to authenticate request." });
        return;
    }

    next();
}