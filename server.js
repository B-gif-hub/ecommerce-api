// 1. NETWORK FIX: Force Node to use a reliable public DNS to bypass local internet blocks
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']); 

// 2. ENVIRONMENT VARIABLES: Load your hidden keys next
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');

const app = express();

// 3. MIDDLEWARE: Allows Express to read incoming JSON data
app.use(express.json());

// 4. ROUTES: Direct all /api/products URLs to our routes file
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('E-commerce API server is up and running!');
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// 5. DATABASE CONNECTION: Connect to MongoDB Atlas and kickstart the server
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ Connected to MongoDB Atlas successfully! Your database is live.');
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('❌ Database connection failed:', error.message);
    });