-- Dormies database schema.
-- Safe to run more than once: it only creates the database and tables
-- if they do not exist yet. It never drops tables or deletes data.

CREATE DATABASE IF NOT EXISTS dormies;
USE dormies;

CREATE TABLE IF NOT EXISTS apartments (
    apartmentId INT AUTO_INCREMENT PRIMARY KEY,
    located VARCHAR(100) NOT NULL,
    floor INT NOT NULL,
    numOfRooms INT NOT NULL,
    balcony BOOLEAN NOT NULL,
    college VARCHAR(150) NOT NULL,
    basePrice DECIMAL(10,2) NOT NULL,
    apartmentType VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS listings (
    listingId INT AUTO_INCREMENT PRIMARY KEY,
    apartmentId INT NOT NULL,
    listingType VARCHAR(50) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    duration VARCHAR(50),
    description TEXT,
    availability VARCHAR(20) NOT NULL,
    FOREIGN KEY (apartmentId) REFERENCES apartments(apartmentId)
);
