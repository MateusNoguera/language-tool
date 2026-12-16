import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { pool } from "../database/connection.js";
import jwt from "jsonwebtoken";
import { authConfig } from "../config/auth.js";

const SALT_ROUNDS = 12;

export async function register(req: Request, res: Response): Promise<void> {
    const { name, email, password } = req.body ?? {};

    if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
        res.status(400).json({ message: "Name, email and password are required." });
        return;
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2 || normalizedName.length > 100) {
        res.status(400).json({ message: "Name must contain between 2 and 100 characters." });
        return;
    }

    if (normalizedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        res.status(400).json({ message: "Invalid email address." });
        return;
    }

    if ([...password].length < 8 || Buffer.byteLength(password, "utf8") > 72 || password.includes("\0")) {
        res.status(400).json({ message: "Password must contain at least 8 characters, at most 72 bytes and no null characters." });
        return;
    }

    try {
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        const result = await pool.query(`
            INSERT INTO users (name, email, password_hash)
            VALUES ($1, $2, $3)
            RETURNING id, name, email, is_active, created_at
        `, [normalizedName, normalizedEmail, passwordHash]);

        res.status(201).json(result.rows[0]);
    } catch (error) {
        if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") {
            res.status(409).json({ message: "Email already registered." });
            return;
        }

        console.error("Failed to register user:", error);
        res.status(500).json({ message: "Failed to register user." });
    }
}

export async function login(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
        res.status(400).json({ message: "Email and password are required." });
        return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        res.status(400).json({ message: "Invalid email address." });
        return;
    }

    if ([...password].length < 8 || Buffer.byteLength(password, "utf8") > 72 || password.includes("\0")) {
        res.status(401).json({ message: "Invalid email or password." });
        return;
    }

    try {
        const result = await pool.query(`
            SELECT id, name, email, password_hash, is_active
            FROM users
            WHERE LOWER(email) = $1
        `, [normalizedEmail]);

        const user = result.rows[0];

        if (!user || !user.is_active) {
            res.status(401).json({ message: "Invalid email or password." });
            return;
        }

        const passwordMatches = await bcrypt.compare(password, user.password_hash);

        if (!passwordMatches) {
            res.status(401).json({ message: "Invalid email or password." });
            return;
        }

        const token = jwt.sign({}, authConfig.jwtSecret, {
            subject: String(user.id),
            expiresIn: authConfig.jwtExpiresIn,
            algorithm: authConfig.jwtAlgorithm
        });

        res.status(200).json({
            token,
            expires_in: authConfig.jwtExpiresIn,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Failed to authenticate user:", error);
        res.status(500).json({ message: "Failed to authenticate user." });
    }
}