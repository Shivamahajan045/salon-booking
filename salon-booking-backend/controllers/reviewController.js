import Review from "../models/review.js";
import { User, Service, Staff } from "../models/index.js";

// ✅ Add a review
export const addReview = async (req, res) => {
  try {
    const { serviceId, staffId, rating, comment } = req.body;

    const review = await Review.create({
      userId: req.user.id,
      serviceId,
      staffId,
      rating,
      comment,
    });

    res.status(201).json({ success: true, data: review });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Get all reviews for a service
export const getServiceReviews = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const reviews = await Review.findAll({
      where: { serviceId },
      include: [User],
    });
    res.json({ success: true, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Staff/admin respond to a review
export const respondToReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { response } = req.body;

    const review = await Review.findByPk(reviewId);
    if (!review) return res.status(404).json({ message: "Review not found" });

    review.response = response;
    await review.save();

    res.json({ success: true, data: review });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
