import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import  connectDB  from './config/db.js';
import cookieParser from 'cookie-parser';
import fileUpload from 'express-fileupload';
import messsageRouter from './routes/messageRouter.js';
import { errorMiddleware }from './middleware/errorMiddleware.js'
import userRouter from './routes/userRouter.js';
import appointmentRouter from "./routes/appointmentRouter.js";

dotenv.config();

 const app = express();

 app.get('/test', (req, res) => {
    res.send("Server is working");
});
 //app.use(cors());
 app.use(cors({
    origin:[process.env.FRONTEND_URL, process.env.DASHBOARD_URL],
    methods:["GET", "POST", "PUT", "DELETE"],
    credentials: true
 }));
 app.use(cookieParser());
 app.use(express.json());
 app.use(express.urlencoded({extended:true}));  ///for date things

 app.use(fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
 }));
 app.use("/uploads", express.static("uploads"));

 app.use("/api/v1/message", messsageRouter);
 app.use("/api/v1/user", userRouter);
 app.use("/api/v1/appointment", appointmentRouter);

connectDB();

app.use(errorMiddleware);

export default app;