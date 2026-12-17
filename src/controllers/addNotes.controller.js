import { Note } from "../mongoose/schema/notes.js";

export default async (req, res) => {
  const newNote = await Note.create({
    title: req.body.title,
    body: req.body.body,
  });
  res.status(201).send({ msg: "Created Successfully", note: newNote });
};
