
// models/apartments.js - Handles apartment data in MySQL

// Import the database connection
const db = require('../util/database');

module.exports = class Apartment {

  // Creates an apartment object with the given details
  constructor(located, floor, numOfRooms, balcony, college, basePrice, apartmentType) {
    this.located = located;
    this.floor = floor;
    this.numOfRooms = numOfRooms;
    this.balcony = balcony;
    this.college = college;
    this.basePrice = basePrice;
    this.apartmentType = apartmentType;
  }

  // Gets all apartments saved in the database
  static async getAll() {
    const [rows] = await db.execute(
      'SELECT apartmentId, located, floor, numOfRooms, balcony, college, basePrice, apartmentType FROM apartments'
    );

    return rows;
  }

  // Saves a new apartment in the database
  async save() {
    // The question marks are replaced with the apartment values
    const [result] = await db.execute(
      'INSERT INTO apartments (located, floor, numOfRooms, balcony, college, basePrice, apartmentType) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [this.located, this.floor, this.numOfRooms, this.balcony, this.college, this.basePrice, this.apartmentType]
    );

    // Returns the ID that MySQL created for the new apartment
    return result.insertId;
  }
};
