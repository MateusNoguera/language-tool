import { Router } from "express";
import { getCurrentUser, getUserDecks, addUserDeck, removeUserDeck, reviewUserDeckContent, getNextUserDeckContent } from "../controllers/usersController.js";
import { authenticate } from "../middlewares/authenticate.js";

const router = Router();

router.get("/me", authenticate, getCurrentUser);

router.get("/me/decks", authenticate, getUserDecks);

router.post("/me/decks/:id", authenticate, addUserDeck);

router.delete("/me/decks/:id", authenticate, removeUserDeck);

router.post("/me/decks/:id/reviews", authenticate, reviewUserDeckContent);

router.get("/me/decks/:id/study/next", authenticate, getNextUserDeckContent);

export default router;