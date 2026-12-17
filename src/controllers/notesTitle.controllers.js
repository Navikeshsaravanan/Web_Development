import { Note } from "../mongoose/schema/notes.js";

export default async (req, res) => {
  const title = req.params.title;
  const note = await Note.findOne({ title }).collation({ locale: "en", strength: 2 });

  if (!note) {
    return res.status(404).send({ msg: "No note found with the given title" });
  }
  res.status(200).send(note);
};
