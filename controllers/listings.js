// controllers/listings.js
const Listing = require('../models/listings');

// Retrieve all listings
exports.getListings = async (req, res) => {
  try {
    const listings = await Listing.getAll();
    res.status(200).json(listings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Search for available now
exports.getAvailableNow = async (req, res) => {
  try {
    const listings = await Listing.getAll();
    const available = listings.filter(
      listing => listing.availability === 'now'
    );
    res.status(200).json(available);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Advanced search filter for listings
exports.getFilteredListings = async (req, res) => {
  const maxPrice = req.query.maxPrice;
  const availability = req.query.availability;
  const listingType = req.query.listingType;

  try {
    const listings = await Listing.getAll();
    let result = listings;

    if (!maxPrice && !availability && !listingType) {
      return res.status(200).json(result);
    }

    if (maxPrice) {
      result = result.filter(l => l.price <= Number(maxPrice));
    }

    if (availability) {
      result = result.filter(l => l.availability === availability);
    }

    if (listingType) {
      result = result.filter(l => l.listingType === listingType);
    }

    if (result.length === 0) {
      return res.status(404).json({ message: 'No matching listings found.' });
    }

    res.status(200).json(result);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Retrieve a specific listing by its ID
exports.getListingById = async (req, res) => {
  const listingId = Number(req.params.listingId);

  try {
    const listings = await Listing.getAll();
    const listing = listings.find((l) => l.listingId === listingId);

    if (!listing) {
      return res.status(404).json({ message: 'Listing not found.' });
    }

    res.status(200).json(listing);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Create a new listing - the data comes in the request body
exports.addListings = async (req, res) => {
  const { apartmentId, listingType, price, duration, description, availability } = req.body || {};

  // validation
  if (!apartmentId || !listingType || !price || !availability) {
    return res.status(400).json({ message: 'apartmentId, listingType, price and availability are required.' });
  }

  try {
    const listing = new Listing(apartmentId, listingType, price, duration, description, availability);
    const insertedId = await listing.save();
    res.status(201).json({
      message: 'Listing saved successfully',
      insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Update an existing listing
exports.updateListings = async (req, res) => {
  try {
    const listings = await Listing.getAll();
    res.status(200).json(listings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Delete a listing
exports.deleteListings = async (req, res) => {
  try {
    const listings = await Listing.getAll();
    res.status(200).json(listings);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};