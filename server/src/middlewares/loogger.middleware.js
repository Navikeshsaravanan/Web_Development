import fs from 'fs';

const log = (req, res, next) => {
    const time = new Date().toString();
    const logger = `Method: ${req.method}, Time: ${time}, Req URL: ${req.url}\n`;
    fs.appendFile("./src/log/log.txt", logger, (err) => {
        if (err) {
            console.log(err.message);
        }
    });
    next();
};

export default log;
