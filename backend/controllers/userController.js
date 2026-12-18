import {catchAsyncErrors} from "../middleware/catchAsyncError.js";
import ErrorHandler from "../middleware/errorMiddleware.js";
import {User} from "../models/usersSchema.js";
import {generateToken} from "../util/jwtToken.js"
//import cloudinary from "cloudinary";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

// Patient register 
export const patientRegister = catchAsyncErrors(async(req,res,next)=>{
    const {firstName, lastName, email,phone,password, gender,DOB, nic} = req.body;
    
    if(!firstName || !lastName || !email || !phone || !password || !gender || !DOB|| !nic){
        return next(new ErrorHandler("Please Fill full form!", 400));

    }

    const existingUser  = await User.findOne({email});
    if(existingUser ){
        return next(new ErrorHandler("User already register"));
    }

    const user = await User.create({
        firstName, lastName, email,phone,password, gender,DOB, nic,role: "Patient",
    });
    generateToken(user,"User registerd!", 200, res);

    // res.status(200).json({
    //     success:true,
    //     message:"User registerd!",
    //     user: user
    // });
    // console.log(user);
});

export const login = catchAsyncErrors(async(req, res, next)=>{

    const{email, password, confirmPassword, role} = req.body;

    if(!email|| !password || !confirmPassword || !role){
        return next(new ErrorHandler("Please fill all fields" , 400));
    }

    if(password !== confirmPassword){
        return next(new ErrorHandler("Passwords and confirm password is not match", 400));
    }

    const user = await User.findOne({email}).select("+password");
    if(!user){
        return next(new ErrorHandler("Invalid email or password", 400));
    }

    const isPasswordMatched = await user.comparePassword(password);
    if(!isPasswordMatched){
        return next(new ErrorHandler("Invalid password not matched", 400));
    }

    if( role !== user.role){
        return next(new ErrorHandler("user role not found", 400));
    }

        generateToken(user,"User Login Successful!", 200, res);


    // res.status(200).json({
    //     success:true,
    //     message:"User Logged in succesfull!",
    // });
})



export const adminRegister = catchAsyncErrors(async(req,res,next)=>{
    const {firstName, lastName, email,phone,password, gender,DOB, nic} = req.body;
    
    if(!firstName || !lastName || !email || !phone || !password || !gender || !DOB|| !nic){
        return next(new ErrorHandler("Please Fill full form!", 400));

    }

    const isRegistered  = await User.findOne({email});
    if(isRegistered ){
        return next(new ErrorHandler("Admin with this email is already register"));
    }

    const admin = await User.create({
        firstName, lastName, email,phone,password, gender,DOB, nic, role:"Admin",
    });
    //generateToken(user,"Admin registerd!", 200, res);

    res.status(200).json({
        success:true,
        message:"Admin registerd!",
        admin: admin
    });
    // console.log(user);
});

export const getAllDoctors = catchAsyncErrors(async(req,res,next)=>{
    const doctors = await User.find({role:"Doctor"});
    return res.status(200).json({
        success:true,
        doctors,
        
    });
});


export const getUserDetails = catchAsyncErrors(async (req, res, next) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    user,
  });
});

export const logoutAdmin = catchAsyncErrors(async (req, res, next) => {
  res
    .status(201)
    .cookie("adminToken", "", {
      httpOnly: true,
      expires: new Date(Date.now()),
    })
    .json({
      success: true,
      message: "Admin Logged Out Successfully.",
    });
});

export const logoutPatient = catchAsyncErrors(async (req, res, next) => {
  res
    .status(201)
    .cookie("patientToken", "", {
      httpOnly: true,
      expires: new Date(Date.now()),
    })
    .json({
      success: true,
      message: "Patient Logged Out Successfully.",
    });
});

// export const addNewDoctor = catchAsyncErrors(async(req,res,next)=>{
//     if(!req.files || Object.keys(req.files).length === 0){
//         return next(new ErrorHandler("Doctor Avtar Required!",400));
//     }

//     const {docAvatar} = req.files;
//     const allowedFormats = ["image/png", "image/jpeg", "image/web"];
//     if(!allowedFormats.includes(docAvatar.mimetype)){
//         return next(new ErrorHandler("File Format Not Supported!", 400));
//     }

//     const { firstName,
//     lastName,
//     email,
//     phone,
//     nic,
//     DOB,
//     gender,
//     password,
//     doctorDepartment,} = req.body
//     //console.log(req.body);

//      if (!firstName || !lastName || !email || !phone ||
//     !nic || !DOB || !gender || !password || !doctorDepartment || !docAvatar
//   ){
//     return next(new ErrorHandler("Please Fill full Details!", 400));
//   }

//   const isRegistered = await User.findOne({email});
//   if(isRegistered){
//         return next(new ErrorHandler(`${isRegistered.role} already registred with this email`, 400));

//   }

//   const cloudinaryResponse = await cloudinary.uploader.upload(
//     docAvatar.tempFilePath
//   );
//   if(!cloudinaryResponse || ! cloudinaryResponse.error){
//     console.error(
//     "Cloudinary Error:",cloudinaryResponse.error || " UnknowCLodinary Error"
//   );
//    return next(
//       new ErrorHandler("Failed To Upload Doctor Avatar To Cloudinary", 500)
//     );
//   }
//   const doctor = await User.create({
//     firstName,
//     lastName,
//     email,
//     phone,
//     nic,
//     DOB,
//     gender,
//     password,
//     role: "Doctor",
//     doctorDepartment,
//     docAvatar: {
//       public_id: cloudinaryResponse.public_id,
//       url: cloudinaryResponse.secure_url,
//     },
//   });

//   res.status(200).json({
//     success: true,
//     message: "New Doctor Registered",
//     doctor,
//   });
    
// });


export const addNewDoctor = catchAsyncErrors(async (req, res, next) => {

    // Check avatar
    if (!req.files || !req.files.docAvatar) {
        return next(new ErrorHandler("Doctor Avatar Required!", 400));
    }

    const { docAvatar } = req.files;

    // Allowed formats
    const allowedFormats = [
        "image/png",
        "image/jpeg",
        "image/webp"
    ];

    if (!allowedFormats.includes(docAvatar.mimetype)) {
        return next(new ErrorHandler("File Format Not Supported!", 400));
    }

    // Get body data
    const {
        firstName,
        lastName,
        email,
        phone,
        nic,
        DOB,
        gender,
        password,
        doctorDepartment
    } = req.body;

    // Validate fields
    if (
        !firstName ||
        !lastName ||
        !email ||
        !phone ||
        !nic ||
        !DOB ||
        !gender ||
        !password ||
        !doctorDepartment
    ) {
        return next(new ErrorHandler("Please Fill Full Details!", 400));
    }

    // Check existing user
    const isRegistered = await User.findOne({ email });

    if (isRegistered) {
        return next(
            new ErrorHandler(
                `${isRegistered.role} already registered with this email`,
                400
            )
        );
    }

    // Create uploads folder if it doesn't exist
    const uploadDir = path.join(process.cwd(), "uploads");

    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Generate unique image name
    const fileName = `${uuidv4()}${path.extname(docAvatar.name)}`;

    const uploadPath = path.join(uploadDir, fileName);

    // Move image to uploads folder
    await docAvatar.mv(uploadPath);

    // Local image URL
    const imageUrl = `/uploads/${fileName}`;

    // Create doctor
    const doctor = await User.create({
        firstName,
        lastName,
        email,
        phone,
        nic,
        DOB,
        gender,
        password,
        role: "Doctor",
        doctorDepartment,
        docAvatar: {
            public_id: fileName,
            url: imageUrl
        }
    });

    res.status(201).json({
        success: true,
        message: "New Doctor Registered Successfully!",
        doctor
    });

});



/*

{
    "firstName":"Akshay", 
    "lastName":"Kumar", 
    "email":"akshat@gmail.com",
    "phone":"97685341212",
    "password":"12345678900", 
    "gender":"Male",
    "role":"Patient",
    "DOB":"11/2/2003", 
    "nic":"1234567891011"
}


*/