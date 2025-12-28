const express = require("express");
const ageCalc = require("./age");

const app = express();
app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.send("Age Calculator API is running");
});

/**
 * GET /age?dob=YYYY-MM-DD
 * Example:
 * http://localhost:3000/age?dob=2000-05-15
 */
app.get("/age", (req, res) => {
    const { dob } = req.query;

    if (!dob) {
        return res.status(400).json({
            error: "Please provide date of birth (YYYY-MM-DD)"
        });
    }

    const result = ageCalc.calculateAge(dob);

    if (result.error) {
        return res.status(400).json(result);
    }

    res.json({
        dateOfBirth: dob,
        age: result
    });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Age Calculator running on port ${PORT}`);
});
