// backend/routes/notificationRoutes.js
import express from "express";
import { testEmail } from "../controllers/notificationController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/test-email", protect, testEmail);

export default router;
