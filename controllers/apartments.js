// controllers/apartments.js
const Apartment = require('../models/apartments');

exports.getApartments = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();
    res.status(200).json(apartments);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Dynamically calculates a summary of all apartments in the system
exports.getSummary = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();

    const summary = {
      totalApartments: apartments.length,
      byBuilding: {},
      byType: {}
    };

    // Loop through all apartments to calculate totals
    apartments.forEach(apt => {
      // Count apartments per building
      const building = apt.located;
      if (!summary.byBuilding[building]) {
        summary.byBuilding[building] = 0;
      }
      summary.byBuilding[building]++;

      // Count apartments per type (single, couple, etc.)
      const type = apt.apartmentType;
      if (!summary.byType[type]) {
        summary.byType[type] = 0;
      }
      summary.byType[type]++;
    });

    res.status(200).json(summary);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.getfilterApartments = async (req, res) => {
  const located = req.query.located;
  const floor = req.query.floor;
  const numOfRooms = req.query.numOfRooms;
  const balcony = req.query.balcony;
  const college = req.query.college;

  try {
    const apartments = await Apartment.getAll();
    let result = apartments;

    // Quick return: if no query parameters are provided, return everything immediately
    if (!located && !floor && !numOfRooms && !balcony && !college) {
      return res.status(200).json(result);
    }

    // Chaining the filters
    if (located) {
      result = result.filter(a => a.located === located);
    }

    if (floor) {
      // Conversion to Number happens only here, after verifying the user sent a floor
      result = result.filter(a => a.floor === Number(floor));
    }

    if (numOfRooms) {
      result = result.filter(a => a.numOfRooms === Number(numOfRooms));
    }

    if (balcony) {
      // balcony is saved as 1 (has a balcony) or 0 (no balcony) in the database
      result = result.filter(a => (a.balcony === 1) === (balcony === 'true'));
    }

    if (college) {
      result = result.filter(a => a.college === college);
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: 'No matching apartments found.'
      });
    }

    // Return the final filtered array
    res.status(200).json(result);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.getApartmentById = async (req, res) => {
  const apartmentId = Number(req.params.apartmentId);

  try {
    const apartments = await Apartment.getAll();
    const apartment = apartments.find((p) => p.apartmentId === apartmentId);

    if (!apartment) {
      return res.status(404).json({ message: 'Apartment not found.' });
    }

    res.status(200).json(apartment);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

// Create a new apartment - the data comes in the request body
exports.addApartments = async (req, res) => {
  const { located, floor, numOfRooms, balcony, college, basePrice, apartmentType } = req.body || {};

  // validation
  if (!located || floor === undefined || !numOfRooms || balcony === undefined || !college || !basePrice || !apartmentType) {
    return res.status(400).json({ message: 'All apartment fields are required.' });
  }

  try {
    const apartment = new Apartment(located, floor, numOfRooms, balcony, college, basePrice, apartmentType);
    const insertedId = await apartment.save();
    res.status(201).json({
      message: 'Apartment saved successfully',
      insertedId
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.updateApartments = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();
    res.status(200).json(apartments);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};

exports.deleteApartments = async (req, res) => {
  try {
    const apartments = await Apartment.getAll();
    res.status(200).json(apartments);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ message: 'Database error' });
  }
};