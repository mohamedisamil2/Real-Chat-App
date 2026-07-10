import express from "express";
import {
  getAllContact,
  getChatPartner,
  getMessageByUserId,
  sendMessage,
} from "../controller/messagesController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/contacts", protect, getAllContact);
router.get("/chats", protect, getChatPartner);
router.get("/:id", protect, getMessageByUserId);
router.post("/send/:id", protect, sendMessage);

export default router;
