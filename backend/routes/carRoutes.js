import express from "express";
import { getCars, getCarById, addCar, updateCar, getCarBookings } from "../controllers/carController.js";
import verifyToken, { requireAdmin } from "../middleware/verifyToken.js";
import { upload } from "../middleware/multerConfig.js";

const router = express.Router();

// public
router.get("/", getCars);
router.get("/:id", getCarById);
router.get("/:id/bookings", getCarBookings);

// admin (requires JWT + admin)
router.post("/", verifyToken, requireAdmin, upload.single("image"), addCar);
router.put("/:id", verifyToken, requireAdmin, upload.single("image"), updateCar);

export default router;
