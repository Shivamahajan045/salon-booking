import express from "express";
import {
  bookAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
} from "../controllers/appointmentController.js";
import { protect } from "../middleware/authMiddleware.js"; // JWT auth

const router = express.Router();

// All routes protected
router.use(protect);

router.post("/", bookAppointment); // Book new appointment
router.get("/", getAllAppointments); // Get all appointments
router.get("/:id", getAppointmentById); // Get appointment by ID
router.put("/:id", updateAppointment); // Update appointment (reschedule / cancel)

export default router;
