-- Week 11: loads the bakery database before recording video 11.3 onwards.
-- Change G00123456 to your own student ID if you use a different one (four places).
-- Run it in MySQL Workbench, or from a terminal:
--   mysql -u root -p -e "source load-database.sql"
DROP SCHEMA IF EXISTS G00123456;
CREATE SCHEMA G00123456;
CREATE TABLE G00123456.bakes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(6,2) NOT NULL,
  description VARCHAR(255),
  image VARCHAR(100)
);
INSERT INTO G00123456.bakes (name, price, description, image) VALUES
('Scones', 2.50, 'Light and golden, baked each morning.', 'scone.jpg'),
('Sourdough', 4.50, 'A slow-risen loaf with a crisp crust.', 'sourdough.jpg'),
('Brownies', 3.00, 'Rich chocolate squares.', 'brownie.jpg'),
('Lemon drizzle cake', 3.75, 'A soft sponge soaked in lemon syrup.', 'lemon-cake.jpg'),
('Cinnamon swirl', 3.20, 'Soft dough rolled with cinnamon and sugar.', 'cinnamon.jpg');
