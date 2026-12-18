import express from "express";

import { addNewDoctor, adminRegister, getAllDoctors, getUserDetails, login, logoutAdmin, logoutPatient, patientRegister } from "../controllers/userController.js";
const router = express.Router();

import {isAdminAuthenticated,isPatientAuthenticated} from "../middleware/auth.js" 


router.post('/patient/register', patientRegister);
router.post('/login', login);
router.post('/admin/addnew',isAdminAuthenticated, adminRegister);
router.get('/getDoctor', getAllDoctors);
router.get('/admin/me',isAdminAuthenticated, getUserDetails);
router.get('/patient/me',isPatientAuthenticated, getUserDetails);
router.post('/admin/logout',isAdminAuthenticated, logoutAdmin);
router.post('/patient/logout',isPatientAuthenticated, logoutPatient);
router.post('/doctor/addnew',isAdminAuthenticated, addNewDoctor);

export default router;