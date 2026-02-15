import { Router } from "express";
import { createEvent, getAllEvents } from "../controllers/eventController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { requireRole } from "../middlewares/roleMiddleware";

const router = Router();

router.post("/", authMiddleware, requireRole("creator"), createEvent);
router.get("/", authMiddleware, getAllEvents);

export default router;
