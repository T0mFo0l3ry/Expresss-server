// import files and packages up here
const express = require("express");
const morgan = require("morgan");
const data = require("./data.json");

// create your express server below
var app = express();

// add your routes and middleware below

// 1. Use morgan middleware for logging in 'dev' format
app.use(morgan('dev'));

// 2. Respond to GET requests to / route with a 200 status
app.get('/', (req, res) => {
    res.status(200).send("It's working");
});

// 3. Respond to GET requests to /data route with the top spots data
app.get('/data', (req, res) => {
    res.json(data);
});

// finally export the express application
module.exports = app;
