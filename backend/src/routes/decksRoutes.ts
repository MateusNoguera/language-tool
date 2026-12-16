import { Router } from "express";
import { getDecks, getDeckContents } from "../controllers/decksController.js";

const router = Router();

router.get("/", getDecks);

router.get("/:id/contents", getDeckContents);

export default router;