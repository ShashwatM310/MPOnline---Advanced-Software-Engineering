CREATE DATABASE IF NOT EXISTS course_management_db;
USE course_management_db;

CREATE TABLE IF NOT EXISTS students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS course_titles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    stud_id INT NOT NULL,
    title_id INT NOT NULL,
    completed BOOLEAN DEFAULT false,
    FOREIGN KEY (stud_id) REFERENCES students(id),
    FOREIGN KEY (title_id) REFERENCES course_titles(id)
);

-- Insert Mock Data
INSERT INTO students (id, name) VALUES 
(1, 'Shashwat Mishra'),
(2, 'Mudit Sharma'),
(3, 'Manjeet Singh'),
(4, 'Divyansh Kumar'),
(5, 'Shoyuj Sharma'),
(6, 'Atulya Juyal'),
(7, 'Avinash K. Gautam'),
(8, 'Harshit Tiwari'),
(9, 'Hitesh Somani'),
(10, 'Yash Yadav')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO course_titles (id, title) VALUES 
(101, 'Differential Equations'),
(102, 'Electric Circuits'),
(103, 'Operating Systems'),
(104, 'Cloud Computing'),
(105, 'AWS Solution Architect'),
(106, 'Database Management Systems'),
(107, 'Applied Machine Learning'),
(108, 'Computational Chemistry'),
(109, 'Data Structures & Algorithms'),
(110, 'Theory of Computation')
ON DUPLICATE KEY UPDATE title = VALUES(title);

INSERT INTO courses (id, stud_id, title_id, completed) VALUES 
(1, 1, 101, true),
(2, 2, 102, false),
(3, 3, 103, true),
(4, 4, 104, false),
(5, 5, 105, true),
(6, 6, 106, false),
(7, 7, 107, false),
(8, 8, 108, true),
(9, 9, 109, false),
(10, 10, 110, true)
ON DUPLICATE KEY UPDATE stud_id = VALUES(stud_id), title_id = VALUES(title_id), completed = VALUES(completed);

CREATE TABLE IF NOT EXISTS admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Insert Default Admin Data
INSERT INTO admins (username, password) VALUES
('MPOnline', '12345678')
ON DUPLICATE KEY UPDATE password = VALUES(password);