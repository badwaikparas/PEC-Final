require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express()

const sleepRoutes = require('./routes/sleepRoutes');
const mealRoutes = require('./routes/mealRoutes')

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

app.use(express.json())
app.use('/sleep', sleepRoutes);
app.use('/meal', mealRoutes);


app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));
