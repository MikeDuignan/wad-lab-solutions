-- Run setup.sql first. In a new query tab, select the lab database.
USE wad11_seaview;

-- Run the INSERT once. The name is unique. If Mint already exists, skip the INSERT.
INSERT INTO plants (name, price) VALUES ('Mint', 2.75);

-- Find the ID MySQL generated for Mint.
SELECT id, name, price FROM plants ORDER BY name;

SELECT name, price
FROM plants
WHERE price < 4.00
ORDER BY price;
