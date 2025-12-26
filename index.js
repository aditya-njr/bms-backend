const express = require('express');
const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');

env.config();
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get('/home', (req, res) => {
    console.log('Hitting /home');
  return res.json({ success: true, message: 'Fetched Home' });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  mongoose.connect(process.env.DB_URL)
    .then(() => {
      console.log(`Connected to database: ${process.env.DB_NAME}`);
    })
    .catch((err) => {
      console.error('Database connection error:', err);
    });
});