
// models/listings.js - Handles listing data in MySQL

// Import the database connection
const db = require('../util/database');

module.exports = class Listing {

  // Creates a listing object with the given details
  constructor(apartmentId, listingType, price, duration, description, availability) {
    this.apartmentId = apartmentId;
    this.listingType = listingType;
    this.price = price;
    this.duration = duration;
    this.description = description;
    this.availability = availability;
  }

  // Gets all listings saved in the database
  static async getAll() {
    const [rows] = await db.execute(
      'SELECT listingId, apartmentId, listingType, price, duration, description, availability FROM listings'
    );

    return rows;
  }

  // Saves a new listing in the database
  async save() {
    // The question marks are replaced with the listing values
    const [result] = await db.execute(
      `INSERT INTO listings
       (apartmentId, listingType, price, duration, description, availability)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        this.apartmentId,
        this.listingType,
        this.price,
        this.duration,
        this.description,
        this.availability
      ]
    );

    // Returns the ID that MySQL created for the new listing
    return result.insertId;
  }
};
