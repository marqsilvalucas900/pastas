CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Password is '123456' hashed with BCRYPT
INSERT INTO users (name, email, password) VALUES 
('Admin User', 'admin@example.com', '$2y$10$bIVliLxEolADoPP7uzh3IOYAH.z8rRzexj6vxNdZmHbXUe9kSk2QC');
