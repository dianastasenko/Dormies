
 // controllers/apartments.js - Handles requests and responses
const Apartment = require('../models/apartments');

// Returns all apartments from the database
exports.getApartments = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();
    res.status(200).json(apartments);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Calculates a summary of all apartments
exports.getSummary = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();

    const summary = {
      totalApartments: apartments.length,
      byBuilding: {},
      byType: {}
    };

    // Goes through the apartments and counts them by building and type
    apartments.forEach(apt => {
      const building = apt.located;

      if (!summary.byBuilding[building]) {
        summary.byBuilding[building] = 0;
      }
      summary.byBuilding[building]++;

      const type = apt.apartmentType;

      if (!summary.byType[type]) {
        summary.byType[type] = 0;
      }
      summary.byType[type]++;
    });

    res.json(summary);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Filters apartments based on the values sent in the URL
exports.getfilterApartments = async (req, res) => {
  try {
    const located = req.query.located;
    const floor = req.query.floor;
    const numOfRooms = req.query.numOfRooms;
    const balcony = req.query.balcony;
    const college = req.query.college;

    // Gets all apartments before filtering them
    let result = await Apartment.getAll();

    // If no filters were given, return all apartments
    if (!located && !floor && !numOfRooms && !balcony && !college) {
      return res.json(result);
    }

    // Filters the apartments based on the given parameters
    if (located) {
      result = result.filter(a => a.located === located);
    }

    if (floor) {
      result = result.filter(a => a.floor === Number(floor));
    }

    if (numOfRooms) {
      result = result.filter(a => a.numOfRooms === Number(numOfRooms));
    }

    if (balcony) {
      result = result.filter(a => String(Boolean(a.balcony)) === balcony);
    }

    if (college) {
      result = result.filter(a => a.college === college);
    }

    // If no apartments match the filters
    if (result.length === 0) {
      return res.status(404).json({
        message: 'No matching apartments found.'
      });
    }

    // Returns the filtered apartments
    res.json(result);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Returns a specific apartment by its ID
exports.getApartmentById = async (req, res) => {
  try {
    const apartmentId = Number(req.params.apartmentId);
    const apartments = await Apartment.getAll();

    const apartment = apartments.find(p => p.apartmentId === apartmentId);

    // If the apartment does not exist
    if (!apartment) {
      return res.status(404).json({ message: 'Apartment not found.' });
    }

    res.json(apartment);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Temporary functions for future operations
// For now they only return the existing apartments
exports.addApartments = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();
    res.json(apartments);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.updateApartments = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();
    res.json(apartments);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.deleteApartments = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();
    res.json(apartments);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Adds a new apartment to the database
exports.addApartment = async (req, res) => {
  const { located, floor, numOfRooms, balcony, college, basePrice, apartmentType } = req.body || {};

  const aptErrors = [];

  // Checks that all the fields contain valid values
  if (typeof located !== 'string' || !located.trim()) {
    aptErrors.push('Building must be a non-empty string.');
  }

  if (typeof floor !== 'number' || !Number.isFinite(floor) || floor < 0) {
    aptErrors.push('Floor must be a valid non-negative number.');
  }

  if (!Number.isInteger(numOfRooms) || numOfRooms <= 0) {
    aptErrors.push('Number of rooms must be a positive integer.');
  }

  if (typeof balcony !== 'boolean') {
    aptErrors.push('Balcony must be a boolean value.');
  }

  if (typeof college !== 'string' || !college.trim()) {
    aptErrors.push('College must be a non-empty string.');
  }

  if (typeof basePrice !== 'number' || !Number.isFinite(basePrice) || basePrice < 0) {
    aptErrors.push('Base price must be a valid non-negative number.');
  }

  if (typeof apartmentType !== 'string' || !apartmentType.trim()) {
    aptErrors.push('Apartment type must be a non-empty string.');
  }

  // If there are errors, return them without saving the apartment
  if (aptErrors.length > 0) {
    return res.status(400).json({
      message: 'Provide valid values for all apartment fields',
      errors: aptErrors
    });
  }

  try {
    // Creates an apartment object with the given values
    const apartment = new Apartment(
      located.trim(),
      floor,
      numOfRooms,
      balcony,
      college.trim(),
      basePrice,
      apartmentType.trim()
    );

    // Saves the apartment and gets its new ID
    const insertedId = await apartment.save();

    // Returns a success message with the new ID
    res.status(201).json({
      message: 'Apartment saved successfully',
      insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};
