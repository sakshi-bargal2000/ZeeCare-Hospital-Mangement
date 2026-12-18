import { User } from "../models/usersSchema.js";
import { catchAsyncErrors } from "./catchAsyncError.js";
import ErrorHandler from "./errorMiddleware.js";
import jwt from "jsonwebtoken";

// Middleware to authenticate dashboard users
export const isAdminAuthenticated = catchAsyncErrors(
  async (req, res, next) => {
    const token = req.cookies.adminToken;
    if (!token) {
      return next(
        new ErrorHandler("Dashboard User is not authenticated!", 400)
      );
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    const user = await User.findById(decoded.id);

if (!user) {
  return next(new ErrorHandler("Admin account not found!", 401));
}

req.user = user;

if (req.user.role !== "Admin") {
  return next(
    new ErrorHandler("Not authorized for this resource!", 403)
  );
}
    next();
  }
);

// Middleware to authenticate frontend users
export const isPatientAuthenticated = catchAsyncErrors(
  async (req, res, next) => {
    const token = req.cookies.patientToken;

    if (!token) {
      return next(
        new ErrorHandler("Patient is not authenticated!", 401)
      );
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET_KEY
    );

    const user = await User.findById(decoded.id);

    if (!user) {
      return next(
        new ErrorHandler("Patient account not found!", 401)
      );
    }

    if (user.role !== "Patient") {
      return next(
        new ErrorHandler("Patient is not authorized!", 403)
      );
    }

    req.user = user;
    next();
  }
);

export const isAuthorized = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorHandler(
          `${req.user.role} not allowed to access this resource!`
        )
      );
    }
    next();
  };
};