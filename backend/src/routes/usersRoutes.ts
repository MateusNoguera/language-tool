import { Router } from "express";
import { getCurrentUser } from "../controllers/usersController.js";
import { authenticate } from "../middlewares/authenticate.js";

const router = Router();

router.get("/me", authenticate, getCurrentUser);

export default router;