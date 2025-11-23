import db from "../config/db.js";

/**
 * Helper: inclusive days difference count
 */
function daysBetweenInc(a, b) {
  const _MS = 1000 * 60 * 60 * 24;
  return Math.floor((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / _MS) + 1;
}

/**
 * Create a booking while checking overlap (basic)
 */
export const createBooking = async (req, res) => {
  try {
    const userId = req.user.id;
    const { car_id, startDate, endDate } = req.body;

    if (!car_id || !startDate || !endDate) {
      return res.status(400).json({ message: "car_id, startDate and endDate are required" });
    }

    const s = new Date(startDate);
    const e = new Date(endDate);
    if (isNaN(s) || isNaN(e)) return res.status(400).json({ message: "Invalid dates" });
    if (e < s) return res.status(400).json({ message: "End date must be after start date" });

    // check overlap: find bookings that overlap with the requested range
    const [existing] = await db.query(
      `SELECT * FROM bookings WHERE car_id = ? AND status = 'CONFIRMED' AND NOT (endDate < ? OR startDate > ?)`,
      [car_id, startDate, endDate]
    );
    if (existing.length) return res.status(400).json({ message: "Car not available for selected dates" });

    // get car price
    const [carRows] = await db.query("SELECT price_per_day FROM cars WHERE id = ?", [car_id]);
    if (!carRows.length) return res.status(404).json({ message: "Car not found" });

    const price = parseFloat(carRows[0].price_per_day);
    const days = daysBetweenInc(s, e);
    const total = (price * days).toFixed(2);

    const [result] = await db.query(
      "INSERT INTO bookings (user_id, car_id, startDate, endDate, total_price) VALUES (?,?,?,?,?)",
      [userId, car_id, startDate, endDate, total]
    );

    res.json({ message: "Booking confirmed", bookingId: result.insertId, total_price: total });
  } catch (err) {
    console.error("createBooking error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get bookings for logged-in user
 */
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await db.query(
      `SELECT b.*, c.name AS car_name, c.image AS car_image 
       FROM bookings b 
       JOIN cars c ON b.car_id = c.id 
       WHERE b.user_id = ? 
       ORDER BY b.createdAt DESC`,
      [userId]
    );
    res.json(rows);
  } catch (err) {
    console.error("getUserBookings error:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Admin: get all bookings
 */
export const getAllBookings = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT b.*, u.name AS user_name, c.name AS car_name 
       FROM bookings b 
       JOIN users u ON b.user_id = u.id 
       JOIN cars c ON b.car_id = c.id 
       ORDER BY b.createdAt DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error("getAllBookings error:", err);
    res.status(500).json({ error: err.message });
  }
};
