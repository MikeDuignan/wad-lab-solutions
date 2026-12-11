-- Run this file once in MySQL Workbench on your learning machine.
-- This lab uses a dedicated schema. Running this file again keeps your rows.
CREATE DATABASE IF NOT EXISTS wad11_seaview;
USE wad11_seaview;

CREATE TABLE IF NOT EXISTS plants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  price DECIMAL(6,2) NOT NULL
);

-- A unique plant name keeps the three starter plants from being added twice.
INSERT IGNORE INTO plants (name, price) VALUES
  ('Fern', 6.50),
  ('Cactus', 4.00),
  ('Basil', 3.25);

SELECT id, name, price FROM plants ORDER BY name;
