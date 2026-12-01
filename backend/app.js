
const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('dotenv').config({ path: './atlas-credentials.env' });
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(cors());

const routes = require('./routes.js');

app.use('/api/interview', routes);

app.get('/', (req, res) => {
    res.send("InterWeYou platform is working successfully");
});

mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
