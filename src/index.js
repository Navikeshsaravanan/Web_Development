import express from 'express'
import notesRouter from './routes/notes.routes.js';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import mongoose from 'mongoose';

const app = express();
const PORT = 3000;

app.use(cookieParser("navikesh")); //Middle ware to conver the cookie in json format
app.use(express.json()); //Middle ware to convert the req in json format
app.use(session({
    secret:"navikesh",
    saveUninitialized:false,
    resave:false,
    cookie:{
        maxAge:60000*60
    }
}));
// mongoose.connect("mongodb+srv://navikesh_dev:navikesh2008@cluster0.s1cyb0j.mongodb.net/").then(()=>{
//     console.log("mongoose is connected Successfuly!!") 
// }).catch((err)=>console.log(`Error :${err}`));


mongoose
  .connect("mongodb+srv://navikesh_dev:navikesh2008@cluster0.s1cyb0j.mongodb.net/")
  .then(() => {
    console.log("MongoDB connected successfully!");
    app.listen(PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
  })
  .catch((err) => console.error("DB Connection Error:", err));


app.get("/",(req,res)=>{
    res.cookie("user","admin",{maxAge:60000*60,signed:true})
    console.log(req.session);
    console.log(req.session.id);
    res.send({msg:"This is inside cookies"});
});

app.use(notesRouter);



// app.listen(PORT,()=>{
//     console.log(`Server is running in ${PORT}`);
// });