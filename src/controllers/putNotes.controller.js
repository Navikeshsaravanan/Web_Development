import { Note } from "../mongoose/schema/notes.js";

export default async (req, res) => {
  const { oldTitle, newTitle, body } = req.body;
  if (!oldTitle) {
    return res.status(400).send({ msg: "oldTitle is required" });
  }

  const updatedNote = await Note.findOneAndUpdate(
    { title: oldTitle },
    { title: newTitle ?? oldTitle, body },
    { new: true, runValidators: true }
  ).collation({ locale: "en", strength: 2 });

  if (!updatedNote) {
    return res.status(404).send({ msg: "No note found with that title" });
  }
  res.status(200).send({ msg: "Note updated successfully!", note: updatedNote });
};


// export default (req,res)=>{
//     const oldtitle = req.body.oldTitle;
//     if(!oldtitle){
//         return res.status(400).send({"msg":"Not a valid Param"});
//     }
//     const noteIndex = notes.findIndex((note)=>note.title.toLowerCase()===oldtitle.toLowerCase());
//     if(noteIndex==-1){
//         return res.status(404).send({msg:"No title is found"});
//     }
//     notes[noteIndex].title=req.body.newTitle;
//     notes[noteIndex].body = req.body.body;
//     const out = notes[noteIndex];
//     res.status(200).send({msg:"Notes updated sucessfully!!","note":out});
// }