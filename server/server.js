const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Sample API endpoint
  res.json([
    { username: 'Amit', wpm: 85, accuracy: 98 },
    { username: 'Priya', wpm: 78, accuracy: 95 }
  ]);
});

// Basic test route
  res.send('Server is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const mongoose = require('mongoose');
const apiRoutes = require('./routes');

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/typingdb';
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
mongoose.connection.on('connected', () => {
  console.log('Connected to MongoDB');
});
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

// Welcome route
app.get('/', (req, res) => {
  res.send('Welcome to the Typing Ecosystem API!');
});

// API routes
app.use('/api', apiRoutes);
