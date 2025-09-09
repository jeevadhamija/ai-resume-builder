import { generateResume, getResumes } from "../controllers/aiControllers.js";
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/generate", protect, generateResume);
router.get("/history", protect, getResumes);

export const aiRouter = router;

export default router;
