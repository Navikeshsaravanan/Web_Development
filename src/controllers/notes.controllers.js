import {Note} from "../mongoose/schema/notes.js";

export default async(req,res,next)=>{
    const notes = await Note.find();
    res.status(200).send(notes);
};