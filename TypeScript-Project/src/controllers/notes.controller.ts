import type { Request , Response} from "express"
import type { Note } from "../types/note.type.js";
import NoteInstance from "../DAO/notes.dao.js";
import sendResponse from "../utils/response.utils.js";

export async function createNoteController (req : Request<{}, {} , Note>  , res : Response ) {

    const { title , content } = req.body

    const newNote = await NoteInstance.createNote({title , content})

    sendResponse(res , 201 , "Note Created Successfully", newNote)

}