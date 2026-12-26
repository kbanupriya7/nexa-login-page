
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Mock user data
const user = {
    email: "admin@nexa.com",
    password: "admin123"
};

// Login API
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    if (email === user.email && password === user.password) {
        return res.status(200).json({
            success: true,
            message: "Login successful!"
        });
    }

    res.status(401).json({
        success: false,
        message: "Invalid email or password."
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
