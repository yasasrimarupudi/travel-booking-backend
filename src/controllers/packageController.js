// src/controllers/packageController.js
const Package = require("../models/package");

// Get all packages
const getAllPackages = (req, res) => {
  Package.getAll((err, rows) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    res.json({ success: true, packages: rows });
  });
};

// Get package by ID
const getPackageById = (req, res) => {
  const { id } = req.params;
  Package.getById(id, (err, row) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    if (!row) return res.status(404).json({ success: false, message: "Package not found" });
    res.json({ success: true, package: row });
  });
};

// Create package
const createPackage = (req, res) => {
  Package.create(req.body, (err, row) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    res.status(201).json({ success: true, package: row });
  });
};

// Update package
const updatePackage = (req, res) => {
  const { id } = req.params;
  Package.update(id, req.body, (err, row) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    if (!row) return res.status(404).json({ success: false, message: "Package not found" });
    res.json({ success: true, package: row });
  });
};

// Delete package
const deletePackage = (req, res) => {
  const { id } = req.params;
  Package.delete(id, (err, changes) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    if (changes === 0) return res.status(404).json({ success: false, message: "Package not found" });
    res.json({ success: true, message: "Package deleted successfully" });
  });
};
const bookPackage = (req, res) => {
  const { packageId, travelDates, travelers } = req.body;

  if (!packageId || !travelDates || !travelers) {
    return res.status(400).json({ success: false, message: "Missing booking details" });
  }

  // Here, you should insert a booking record into HotelBookings or a dedicated PackageBookings table
  // For simplicity, let's just return a mock response
  const bookingReference = "PKG" + Date.now();

  res.status(201).json({
    success: true,
    bookingReference,
    packageId,
    travelDates,
    travelers
  });
};

// Export all functions
module.exports = {
  getAllPackages,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage,
  bookPackage
};
