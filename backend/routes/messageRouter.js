import express from "express";
import { getAllMessages, sendMessage } from "../controllers/messageController.js";
import { isAdminAuthenticated } from "../middleware/auth.js";
const router = express.Router();


router.post('/send', sendMessage);
router.get('/getAllMessage',isAdminAuthenticated, getAllMessages)

export default router;