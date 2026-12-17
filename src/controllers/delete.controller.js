import { Note } from "../mongoose/schema/notes.js";

export default async (req, res) => {
  const deleted = await Note.findOneAndDelete({
    title: req.body.title,
  }).collation({ locale: "en", strength: 2 });

  if (!deleted) {
    return res.status(404).send({ msg: "No note found with that title" });
  }
  res.status(200).send({ msg: "Deleted Successfully", note: deleted });
};



// import {notes} from "../const/notes.const.js";

// export default (req,res)=>{
//     const oldtitle = req.body.title;
//     const noteIndex = notes.findIndex((note)=>note.title.toLowerCase()===oldtitle.toLowerCase());
//     if(noteIndex==-1){
//         return res.status(404).send({msg:"No title is found"});
//     }
//     const deleted = notes.splice(noteIndex,1);
//     res.status(200).send({"msg":"Deleted Successfully","Note":deleted});
// }