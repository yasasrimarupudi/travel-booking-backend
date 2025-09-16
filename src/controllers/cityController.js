// Example using a Sequelize/SQLite model called City
const { City } = require("../models");

exports.getAllCities = async (req, res, next) => {
  try {
    const cities = await City.findAll({
      attributes: ["id", "name", "country"]
    });
    res.json({ success: true, data: cities });
  } catch (err) {
    next(err);
  }
};
