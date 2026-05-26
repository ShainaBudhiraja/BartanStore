import express from "express";

const router = express.Router();

import {
    registerUser,
    loginUser,
    getUserProfile
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";


// Routes
router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", protect, getUserProfile);


// IMPORTANT
export default router;