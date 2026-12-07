// models/apartments.js - the code that talks to the apartments table in the database
const db = require('../util/database');

module.exports = class Apartment {
  constructor(located, floor, numOfRooms, balcony, college, basePrice, apartmentType) {
    this.located = located;
    this.floor = floor;
    this.numOfRooms = numOfRooms;
    this.balcony = balcony;
    this.college = college;
    this.basePrice = basePrice;
    this.apartmentType = apartmentType;
  }

  // saves this apartment in the database and returns its new id
  async save() {
    const [result] = await db.execute(
      'INSERT INTO apartments (located, floor, numOfRooms, balcony, college, basePrice, apartmentType) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [this.located, this.floor, this.numOfRooms, this.balcony, this.college, this.basePrice, this.apartmentType]
    );
    return result.insertId;
  }

  // fetches all the apartments from the database
  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM apartments');
    return rows;
  }
};