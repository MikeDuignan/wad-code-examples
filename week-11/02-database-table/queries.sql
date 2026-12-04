CREATE SCHEMA G00123456;
SHOW DATABASES;
CREATE TABLE G00123456.bakes (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, price DECIMAL(6,2) NOT NULL, description VARCHAR(255), image VARCHAR(100));
-- Add the three bakes from app.js
INSERT INTO G00123456.bakes (name, price, description, image) VALUES ('Scones', 2.50, 'Light and golden, baked each morning.', 'scone.jpg'), ('Sourdough', 4.50, 'A slow-risen loaf with a crisp crust.', 'sourdough.jpg'), ('Brownies', 3.00, 'Rich chocolate squares.', 'brownie.jpg');
-- Add two new bakes
INSERT INTO G00123456.bakes (name, price, description, image) VALUES ('Lemon drizzle cake', 3.75, 'A soft sponge soaked in lemon syrup.', 'lemon-cake.jpg'), ('Cinnamon swirl', 3.20, 'Soft dough rolled with cinnamon and sugar.', 'cinnamon.jpg');
SELECT * FROM G00123456.bakes;
SELECT name, price FROM G00123456.bakes WHERE price < 3.5;
