// Example with a simple SQLite/Sequelize model called Airport
const { Airport } = require("../models");

exports.searchAirports = async (req, res, next) => {
  try {
    const q = req.query.search || "";
    const airports = await Airport.findAll({
      where: {
        name: { [require("sequelize").Op.like]: `%${q}%` }
      }
    });
    res.json({ success: true, data: airports });
  } catch (err) {
    next(err);
  }
};
