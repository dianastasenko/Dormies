// models/listings.js - the code that talks to the listings table in the database
const db = require('../util/database');

module.exports = class Listing {
  constructor(apartmentId, listingType, price, duration, description, availability) {
    this.apartmentId = apartmentId;
    this.listingType = listingType;
    this.price = price;
    this.duration = duration;
    this.description = description;
    this.availability = availability;
  }

  // saves this listing in the database and returns its new id
  async save() {
    const [result] = await db.execute(
      'INSERT INTO listings (apartmentId, listingType, price, duration, description, availability) VALUES (?, ?, ?, ?, ?, ?)',
      [this.apartmentId, this.listingType, this.price, this.duration, this.description, this.availability]
    );
    return result.insertId;
  }

  // fetches all the listings from the database
  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM listings');
    return rows;
  }
};