import { Router } from "express";
import { getCurrentUser, getUserDecks } from "../controllers/usersController.js";
import { authenticate } from "../middlewares/authenticate.js";

const router = Router();

router.get("/me", authenticate, getCurrentUser);

router.get("/me/decks", authenticate, getUserDecks);

export default router;