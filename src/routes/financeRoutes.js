import express from "express";
import {
  createFinance,
  getFinance,
  updateFinance,
  deleteFinance,
} from "../controllers/financeController.js";
import { protect } from "../middleware/authMiddleware.js";
import { getAnalytics } from "../controllers/financeAnalyticsController.js";

router.get("/analytics", protect, getAnalytics);

const router = express.Router();

router.post("/", protect, createFinance);
router.get("/", protect, getFinance);
router.put("/:id", protect, updateFinance);
router.delete("/:id", protect, deleteFinance);

export default router;
