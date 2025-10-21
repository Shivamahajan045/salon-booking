import express from "express";
import {
  addReview,
  getServiceReviews,
  respondToReview,
} from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", addReview); // Add review
router.get("/service/:serviceId", getServiceReviews); // Get reviews for a service
router.put("/respond/:reviewId", respondToReview); // Staff respond

export default router;
