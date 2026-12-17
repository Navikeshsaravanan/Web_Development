import fs from 'fs';
const log = (req,res,next)=>{
    const time = new Date();
    const log = `Method:${req.method},Time:${time.toString()},Req URL:${req.url}\n`
    fs.appendFile("./Logs.txt",log,(err)=>{
        if(err){
            console.log(err.message);
        }
    });
    next();
};
export default log;