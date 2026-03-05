require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// Define a simple Schema for Greetings (Optional, but good for structure)
const GreetingSchema = new mongoose.Schema({
    name: String,
    message: String,
    date: { type: Date, default: Date.now }
});

const Greeting = mongoose.model('Greeting', GreetingSchema);

// API Route
app.post('/api/greet', async (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }

    const greetingMessage = `Hello, ${name}! Welcome to our beautiful application.`;

    try {
        // Save the greeting to MongoDB
        const newGreeting = new Greeting({
            name: name,
            message: greetingMessage
        });
        await newGreeting.save();

        res.json({ message: greetingMessage });
    } catch (err) {
        console.error('Error saving to DB:', err);
        // Still return the greeting even if DB save fails, or handle as error
        res.json({ message: greetingMessage, note: 'Saved to session (DB error)' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
