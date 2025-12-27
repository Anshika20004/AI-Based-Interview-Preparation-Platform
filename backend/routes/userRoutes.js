import express from "express";
import multer from "multer";
import { updateProfile, uploadResume } from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.put("/profile", protect, updateProfile);
router.post("/resume", protect, upload.single("resume"), uploadResume);

export default router;

