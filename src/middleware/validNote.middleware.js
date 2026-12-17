export const validNote = (req,res,next)=>{
    if(!req.body.title){
        return res.status(400).send({msg:"Error Title is Required"});
    }
    next();
};