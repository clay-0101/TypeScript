import { Router } from "express";
import { createNoteController, getNoteController } from "../controllers/notes.controller.js";
import { asyncHandler } from "../utils/error.utils.js";

let router = Router()

router.post("/", asyncHandler(createNoteController))

router.get("/:id", asyncHandler(getNoteController))

export default router