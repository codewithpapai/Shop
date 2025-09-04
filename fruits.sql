CREATE TABLE fruits (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(5,2) NOT NULL
);

INSERT INTO fruits (name, price) VALUES
('Apple', 2.00),
('Banana', 1.50),
('Mango', 3.00);