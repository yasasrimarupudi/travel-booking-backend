const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/database");

require("dotenv").config();

// REGISTER
exports.register = (req, res) => {
    const { firstName, lastName, email, password, phone, dateOfBirth } = req.body;

    if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "firstName, lastName, email and password are required"
        });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const sql = `INSERT INTO users (firstName, lastName, email, password, phone, dateOfBirth)
                 VALUES (?, ?, ?, ?, ?, ?)`;

    db.run(sql, [firstName, lastName, email, hashedPassword, phone, dateOfBirth], function(err) {
        if (err) {
            if (err.message.includes("UNIQUE constraint failed")) {
                return res.status(409).json({ success: false, message: "Email already exists" });
            }
            return res.status(500).json({ success: false, message: err.message });
        }
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            userId: this.lastID
        });
    });
};

// LOGIN
exports.login = (req, res) => {
    const { email, password } = req.body;

    const sql = `SELECT * FROM users WHERE email = ?`;
    db.get(sql, [email], (err, user) => {
        if (err || !user) {
            return res.status(400).json({ success: false, message: "Invalid email or password" });
        }

        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            success: true,
            token,
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email
            }
        });
    });
};
