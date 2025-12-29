import express from "express";
import { getDailyDecision } from "../controllers/decisionController.js";

const router = express.Router();

router.get("/daily", getDailyDecision);

export default router;
