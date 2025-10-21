import express from "express";
import {
  getAllUsers,
  deleteUser,
  getAllAppointments,
  updateAppointmentStatus,
  getAllServices,
  addService,
  updateService,
  deleteService,
  getAllStaff,
  addStaff,
  updateStaff,
  deleteStaff,
  getAllReviews,
} from "../controllers/adminController.js";

import { protect } from "../middleware/authMiddleware.js";
import { admin } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(protect);
router.use(admin);

// Users
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);

// Appointments
router.get("/appointments", getAllAppointments);
router.put("/appointments/:id", updateAppointmentStatus);

// Services
router.get("/services", getAllServices);
router.post("/services", addService);
router.put("/services/:id", updateService);
router.delete("/services/:id", deleteService);

// Staff
router.get("/staff", getAllStaff);
router.post("/staff", addStaff);
router.put("/staff/:id", updateStaff);
router.delete("/staff/:id", deleteStaff);

// Reviews
router.get("/reviews", getAllReviews);

export default router;
