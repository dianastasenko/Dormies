
 // controllers/listings.js - Handles requests and responses
const Listing = require('../models/listings');

// Returns all listings from the database
exports.getListings = async (req, res) => {
  try {
    const listings = await Listing.getAll();
    res.status(200).json(listings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Returns only the listings that are available now
exports.getAvailableNow = async (req, res) => {
  try {
    const listings = await Listing.getAll();

    const available = listings.filter(
      listing => listing.availability === 'now'
    );

    res.json(available);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Filters listings based on the values sent in the URL
exports.getFilteredListings = async (req, res) => {
  try {
    const maxPrice = req.query.maxPrice;
    const availability = req.query.availability;
    const listingType = req.query.listingType;

    // Gets all listings before filtering them
    let result = await Listing.getAll();

    // If no filters were given, return all listings
    if (!maxPrice && !availability && !listingType) {
      return res.json(result);
    }

    // Filters the listings based on the given parameters
    if (maxPrice) {
      result = result.filter(l => Number(l.price) <= Number(maxPrice));
    }

    if (availability) {
      result = result.filter(l => l.availability === availability);
    }

    if (listingType) {
      result = result.filter(l => l.listingType === listingType);
    }

    // If no listings match the filters
    if (result.length === 0) {
      return res.status(404).json({
        message: 'No matching listings found.'
      });
    }

    // Returns the filtered listings
    res.json(result);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Returns a specific listing by its ID
exports.getListingById = async (req, res) => {
  try {
    const listingId = Number(req.params.listingId);
    const listings = await Listing.getAll();

    const listing = listings.find(l => l.listingId === listingId);

    // If the listing does not exist
    if (!listing) {
      return res.status(404).json({
        message: 'Listing not found.'
      });
    }

    res.json(listing);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Temporary functions for future operations
// For now they only return the existing listings
exports.updateListings = async (req, res) => {
  try {
    const listings = await Listing.getAll();
    res.json(listings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.deleteListings = async (req, res) => {
  try {
    const listings = await Listing.getAll();
    res.json(listings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Adds a new listing to the database
exports.addListing = async (req, res) => {
  const { apartmentId, listingType, price, duration, description, availability } = req.body || {};

  const errors = [];

  // Checks that the apartment ID is a positive integer
  if (!Number.isInteger(apartmentId) || apartmentId <= 0) {
    errors.push('apartmentId must be a positive integer');
  }

  // Checks that the listing fields contain valid values
  if (typeof listingType !== 'string' || !listingType.trim()) {
    errors.push('listingType must be a non empty string');
  }

  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
    errors.push('price must be a valid non-negative number');
  }

  // Duration is only required for sublet listings
  if (listingType === 'sublet' &&
      (typeof duration !== 'string' || !duration.trim())) {
    errors.push('duration is required for sublet listings');
  }

  if (duration != null && typeof duration !== 'string') {
    errors.push('duration must be a string');
  }

  if (typeof description !== 'string' || !description.trim()) {
    errors.push('description must be a non empty string');
  }

  if (typeof availability !== 'string' || !availability.trim()) {
    errors.push('availability must be a non empty string');
  }

  // If there are errors, return them without saving the listing
  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Invalid listing data',
      errors: errors
    });
  }

  try {
    // Creates a listing object with the given values
    const listing = new Listing(
      apartmentId,
      listingType.trim(),
      price,
      typeof duration === 'string' ? duration.trim() || null : null,
      description.trim(),
      availability.trim()
    );

    // Saves the listing and gets its new ID
    const insertedId = await listing.save();

    // Returns a success message with the new ID
    res.status(201).json({
      message: 'Listing saved successfully',
      insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};
