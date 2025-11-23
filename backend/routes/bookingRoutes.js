import express from "express";
import verifyToken, { requireAdmin } from "../middleware/verifyToken.js";
import { createBooking, getUserBookings, getAllBookings } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", verifyToken, createBooking);
router.get("/me", verifyToken, getUserBookings);
router.get("/", verifyToken, requireAdmin, getAllBookings);

export default router;
