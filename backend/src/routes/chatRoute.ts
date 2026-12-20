import { Router } from "express";
import { postMentorChat } from "../controllers/chatController";

const router = Router();

router.post("/chat", postMentorChat);

export default router;
