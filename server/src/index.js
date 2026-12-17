import router from "./routes/students.routes.js";
import express from "express";
import cookieParser from 'cookie-parser';
import log from "./middlewares/loogger.middleware.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cookieParser("SECRET"));
app.use(express.json());
app.use(log);
app.use(router);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});
