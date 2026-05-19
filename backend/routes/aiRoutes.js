import express from "express";

import protect from "../middleware/authMiddleware.js";

import { analyzeComplaint, chatConversation, getChatHistory } from "../controllers/aiController.js";

const router = express.Router();

router.post(
  "/analyze",
  protect,
  analyzeComplaint
);

router.post(
  "/chat",
  protect,
  chatConversation
);

router.get(
  "/chat/history",
  protect,
  getChatHistory
);

export default router;