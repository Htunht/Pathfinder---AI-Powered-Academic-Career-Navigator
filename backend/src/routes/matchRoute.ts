import { Router } from "express";
import { getMajors, getRecommendations } from "../controllers/matchController";

const router = Router();

router.get("/majors", getMajors);
router.post("/recommendations", getRecommendations);

export default router;
