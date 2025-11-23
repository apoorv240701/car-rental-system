import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "D6_92684_Apoorv",
  password: process.env.DB_PASS || "manager",
  database: process.env.DB_NAME || "carrental",
  waitForConnections: true,
  connectionLimit: 10
});

export default pool;
