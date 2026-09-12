const express = require('express')
const cors = require('cors')
require('dotenv').config();
require("dotenv").config({ path: "./atlas-credentials.env" });
console.log("APP.JS STARTED");
console.log("MONGODB_URI EXISTS:", !!process.env.MONGODB_URI);
const mongoose = require("mongoose")

const app = express()
app.use(express.json())
app.use(cors())
const routes = require('./routes.js')

app.use('/api/interview', routes);
app.get('/', (req, res) => {
    res.send("Interview platform is working successfully");
});
mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 }).then(() => console.log("MongoDB connected")).catch(err => console.log(err));
app.listen(8080, () => {
    console.log('Server running on port 8080')
});