import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  authUser,
  getProfileUser,
  logoutUser,
  registerUser,
  updateUserProfile,
} from "../controller/usersController.js";
import { arcjetProtection } from "../middleware/arcjetMiddleware.js";

const router = express.Router();

// router.get("/test", arcjetProtection, (req, res) => {
//   res.status(200).json({ message: "test rate limit" });
// });

router.post("/login", arcjetProtection, authUser);
router.post("/", arcjetProtection, registerUser);
router.post("/logout", arcjetProtection, logoutUser);
router.get("/profile", protect, arcjetProtection, getProfileUser);
router.put("/profile", protect, arcjetProtection, updateUserProfile);

export default router;
