CREATE DATABASE Final_Web;
USE Final_web;

CREATE TABLE usuarios (
	id INT PRIMARY KEY AUTO_INCREMENT, 
    nombre VARCHAR(100) NOT NULL, 
    email varchar(50) NOT NULL UNIQUE, 
    contraseña VARCHAR(50) NOT NULL);
    
SELECT * FROM usuarios;

desc usuarios;
INSERT INTO usuarios (nombre, email, contraseña)
VALUES ('Usuario Prueba', 'prueba@example.com', '1234');