import { Router } from "express";
import { createNoteController } from "../controllers/notes.controller.js";

let router = Router()

router.post("/", createNoteController)

export default router