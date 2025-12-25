
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const coursesRouter = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Built-in middleware
app.use(express.json());

// Routes
app.use('/api/courses', coursesRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

