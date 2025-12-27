const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { Sequelize } = require('sequelize');

// Load environment variables [cite: 199]
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows React frontend to communicate with API [cite: 262]
app.use(express.json()); // Essential for receiving JSON payloads in Admin forms [cite: 269]

// Database Connection (Sequelize) [cite: 254, 256]
const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false, // Set to true to see SQL queries in the console
});

// Test Database Connection
const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('PostgreSQL Connected via Sequelize...');
    } catch (err) {
        console.error('Unable to connect to the database:', err);
        process.exit(1);
    }
};

connectDB();

// --- Placeholder Routes based on Requirements ---

// Public: Site Details & Content [cite: 169, 170]
app.get('/api/site-details', (req, res) => {
    res.json({ message: "Tucson Golden Doodles Global Settings" });
});

// Public: Dog Management (Puppies/Parents) [cite: 178, 179]
app.get('/api/puppies', (req, res) => {
    res.json({ message: "List of puppies sorted by birth_date" });
});

// Protected: Admin Management (Requires Auth Middleware) [cite: 184]
app.post('/api/admin/upload', (req, res) => {
    // This will eventually handle the AWS S3 Image Pipeline [cite: 75, 210]
    res.json({ message: "Image upload endpoint ready" });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});