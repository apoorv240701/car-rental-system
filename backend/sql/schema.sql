CREATE DATABASE IF NOT EXISTS carrental;
USE carrental;

DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS cars;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  isAdmin TINYINT DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  brand VARCHAR(100),
  model VARCHAR(100),
  year INT,
  seats INT,
  price_per_day DECIMAL(10,2) NOT NULL,
  isAvailable TINYINT DEFAULT 1,
  image VARCHAR(255),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  car_id INT NOT NULL,
  startDate DATE NOT NULL,
  endDate DATE NOT NULL,
  total_price DECIMAL(10,2) DEFAULT 0,
  status ENUM('CONFIRMED','CANCELLED','COMPLETED') DEFAULT 'CONFIRMED',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE
);

-- sample cars
INSERT INTO cars (name, brand, model, year, seats, price_per_day, isAvailable)
VALUES
('Toyota Innova', 'Toyota', 'Innova Crysta', 2020, 7, 3500.00, 1),
('Hyundai Creta', 'Hyundai', 'Creta S', 2021, 5, 2200.00, 1),
('Honda City', 'Honda', 'City V', 2019, 5, 2000.00, 1);
