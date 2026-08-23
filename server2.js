// server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// MongoDB connection
// Database "myDatabase" will be created automatically if it doesn't exist
const mongoURL = 'mongodb://192.168.7.10:27017/myDatabase';

mongoose.connect(mongoURL, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB (database will be created if it doesn\'t exist)'))
    .catch(err => console.error('MongoDB connection error:', err));

// Define a simple schema
const ItemSchema = new mongoose.Schema({
    name: String,
    value: Number
});

const Item = mongoose.model('Item', ItemSchema);

// POST API to save data
app.post('/api/items', async (req, res) => {
    try {
        const newItem = new Item(req.body);
        const savedItem = await newItem.save();
        res.status(201).json(savedItem);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
