import { catchAsyncErrors } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../middleware/errorMiddleware.js";
import { User } from "../models/usersSchema.js";
import { Appointment } from "../models/appointmentSchema.js";

export const postAppointment = catchAsyncErrors(async(req, res, next)=>{
    const { firstName,
    lastName,
    email,
    phone,
    nic,
    DOB,
    gender,
    appointment_date,
    department,
    doctor_firstName,
    doctor_lastName,
    hasVisited,
    address, } = req.body;

     if (
    !firstName ||
    !lastName ||
    !email ||
    !phone ||
    !nic ||
    !DOB ||
    !gender ||
    !appointment_date ||
    !department ||
    !doctor_firstName ||
    !doctor_lastName ||
    !address
  ) {
    return next(new ErrorHandler("Please Fill Full Form!", 400));
  }
  const isConflict = await User.find({firstName: doctor_firstName, lastName : doctor_lastName, role : "Doctor", doctorDepartment : department});

  if(isConflict.length === 0){
    return next( new ErrorHandler("Doctor not found", 404));
  }
  if(isConflict.length >1){
    return next( new ErrorHandler("Doctors conflict ! please contact throgh email or Phone", 404));
  }
  //console.log(isConflict);
  const doctorId = isConflict[0]._id;
 // console.log(doctorId);
  const patientId = req.user._id;
  //console.log(req.user);
  //console.log(patientId);
  const appointment = await  Appointment.create({
     firstName,
    lastName,
    email,
    phone,
    DOB,
    nic,
    appointment_date,
    department,
    doctor_firstName,
    doctor_lastName,
    hasVisited,
    address,
    gender,
    appointment_date,
    department,
    doctor:{
        firstName : doctor_firstName,
        lastName : doctor_lastName
    },
    hasVisited,
    address,
    doctorId,
    patientId
  });
   res.status(200).json({
    success: true,
    message: "Appointment Sent Successfully",
    appointment,
   })

});

export const getAllAppointments = catchAsyncErrors(async (req, res, next) => {
  const appointments = await Appointment.find();
  res.status(200).json({
    success: true,
    appointments,
  });
});

export const updateAppointmentStatus = catchAsyncErrors(
  async (req, res, next) => {
    const { id } = req.params;
    let appointment = await Appointment.findById(id);
    if (!appointment) {
      return next(new ErrorHandler("Appointment not found!", 404));
    }
    appointment = await Appointment.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
      useFindAndModify: false,
    });
    res.status(200).json({
      success: true,
      message: "Appointment Status Updated!",
      appointment,
    });
  }
);
export const deleteAppointment = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const appointment = await Appointment.findById(id);
  if (!appointment) {
    return next(new ErrorHandler("Appointment Not Found!", 404));
  }
  await appointment.deleteOne();
  res.status(200).json({
    success: true,
    message: "Appointment Deleted!",
  });
});