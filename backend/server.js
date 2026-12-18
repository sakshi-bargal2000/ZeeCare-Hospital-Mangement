
import app from './app.js'
import dotenv from 'dotenv';
//import  connectDB  from './config/db.js';
import cloudinary from "cloudinary";
dotenv.config();
// cloudinary.v2.config({
//     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//     api_key:process.env.CLOUDINARY_API_KEY,
//     api_secret:process.env.CLOUDINARY_API_SECRET
// });




const PORT = process.env.Port || 5002

app.listen(PORT,()=>{
    console.log(`Server Runnning on  ${PORT}`);
})



///https://youtu.be/9OGhwqWQ8fI?si=5LUMOuHktN80SCSo  video linnk Hospital management project

