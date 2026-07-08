import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authUser, getProfileUser, logoutUser, registerUser, updateUserProfile } from "../controller/usersController.js";

const router = express.Router();

router.post("/login", authUser);
router.post("/", registerUser);
router.post("/logout", logoutUser);
router.get("/profile", protect, getProfileUser);
router.put("/profile", protect, updateUserProfile);

export default router;
