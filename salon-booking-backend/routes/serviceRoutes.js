import express from "express";
import {
  addService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";

const router = express.Router();

router.post("/", addService); // Add new service
router.get("/", getAllServices); // Get all services
router.get("/:id", getServiceById); // Get service by ID
router.put("/:id", updateService); // Update service
router.delete("/:id", deleteService); // Delete service

export default router;
