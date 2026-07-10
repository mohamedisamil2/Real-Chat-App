import express from "express";
import {
  getAllContact,
  getChatPartner,
  getMessageByUserId,
  sendMessage,
} from "../controller/messagesController.js";
import { protect } from "../middleware/authMiddleware.js";
import { arcjetProtection } from "../middleware/arcjetMiddleware.js";

const router = express.Router();

router.use(arcjetProtection, protect);
router.get("/contacts", getAllContact);
router.get("/chats", getChatPartner);
router.get("/:id", getMessageByUserId);
router.post("/send/:id", sendMessage);

export default router;
