import db from "../config/db.js";

/**
 * Get all cars
 */
export const getCars = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM cars ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("getCars error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get a single car by id
 */
export const getCarById = async (req, res) => {
  try {
    const id = req.params.id;
    const [rows] = await db.query("SELECT * FROM cars WHERE id = ?", [id]);
    if (!rows.length) return res.status(404).json({ message: "Car not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error("getCarById error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Admin: add car (supports image upload with multer)
 */
export const addCar = async (req, res) => {
  try {
    const { name, brand, model, year, seats, price_per_day } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    if (!name || !price_per_day) {
      return res.status(400).json({ message: "Car name and price_per_day are required" });
    }

    const [result] = await db.query(
      "INSERT INTO cars (name, brand, model, year, seats, price_per_day, image) VALUES (?,?,?,?,?,?,?)",
      [name, brand || null, model || null, year || null, seats || null, price_per_day, imagePath]
    );

    res.json({ message: "Car added", id: result.insertId });
  } catch (err) {
    console.error("addCar error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Admin: update car (accepts optional image)
 */
export const updateCar = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, brand, model, year, seats, price_per_day, isAvailable } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : undefined;

    const [existing] = await db.query("SELECT * FROM cars WHERE id = ?", [id]);
    if (!existing.length) return res.status(404).json({ message: "Car not found" });

    const car = existing[0];
    const finalImage = imagePath === undefined ? car.image : imagePath;

    await db.query(
      "UPDATE cars SET name=?, brand=?, model=?, year=?, seats=?, price_per_day=?, isAvailable=?, image=? WHERE id = ?",
      [
        name || car.name,
        brand || car.brand,
        model || car.model,
        year || car.year,
        seats || car.seats,
        price_per_day || car.price_per_day,
        isAvailable === undefined ? car.isAvailable : isAvailable,
        finalImage,
        id
      ]
    );

    res.json({ message: "Car updated" });
  } catch (err) {
    console.error("updateCar error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get confirmed bookings for a car (used by frontend to mark booked dates)
 */
export const getCarBookings = async (req, res) => {
  try {
    const carId = req.params.id;
    const [rows] = await db.query(
      "SELECT startDate, endDate FROM bookings WHERE car_id = ? AND status = 'CONFIRMED'",
      [carId]
    );
    res.json(rows);
  } catch (err) {
    console.error("getCarBookings error:", err);
    res.status(500).json({ error: err.message });
  }
};
