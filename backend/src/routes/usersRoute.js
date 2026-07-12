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

router.use(arcjetProtection);
router.post("/login", authUser);
router.post("/", registerUser);
router.post("/logout", logoutUser);
router.get("/profile", protect, getProfileUser);
router.get("/check", protect, (req, res) => res.status(200).json(req.user));

router.put("/profile", protect, updateUserProfile);

export default router;
