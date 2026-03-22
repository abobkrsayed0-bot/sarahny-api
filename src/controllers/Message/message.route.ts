import { Router } from "express";
import { messageValidation } from "../../Validators/validators";
import { validateRequest } from "../../middlewares/validateRequest";
import { sendMessage } from "./Send message/sendMessage.controller";
import { verifyToken } from "../../middlewares/auth.middleware";
import { getMyMessages } from "./Get my messages/getMyMessages.controller";
import { deleteMessage } from "./Delete message/deleteMessage.controller";
import { markMessageAsRead } from "./Mark read/markRead.controller";
import { unreadMessages } from "./Un Read messages/unReadMessages.controller";
import { editMessage } from "./Edit message/editMessage.controller";
import { searchMessages } from "./Search messages/searchMessages.controller";
import { getMessageById } from "./Get Message by ID/getMessagebyID.controller";



const messageRouter = Router();

//Send message
messageRouter.post("/send/:slug", messageValidation, validateRequest, sendMessage);

//My messages
messageRouter.get("/", verifyToken, getMyMessages);

//Delete message
messageRouter.delete("/:id", verifyToken, deleteMessage);

//Mark Read
messageRouter.patch("/read/:id", verifyToken, markMessageAsRead);

//Unread messages
messageRouter.get("/unread", verifyToken, unreadMessages);

//Edit Message
messageRouter.patch("/edit/:id", verifyToken, editMessage);

//Search for messages
messageRouter.get("/search", verifyToken, searchMessages);

//get Message by ID
messageRouter.get("/:id", verifyToken, getMessageById);

export default messageRouter;
