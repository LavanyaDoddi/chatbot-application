
import express from "express"
import { Message } from "../controllers/botController.js";

const router = express()

router.post("/message", Message)

export default router;