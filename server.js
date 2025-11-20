//import required modules
const express = require('express');
const mongoose = require('mongoose');
const taskRoutes = require('./routes'); // Importing the task routes


//create express server & middleware
const app = express();
app.use(express.json()); // Middleware to parse JSON bodies

//constants
const mongoUri = 'mongodb://localhost:27017/taskdb'; // Replace with your MongoDB URI
const port = 3000;

// MongoDB connection
mongoose.connect(mongoUri, {
     useNewUrlParser: true,
      useUnifiedTopology: true
    }) .then(() => {
        console.log('Connected to MongoDB');
    }).catch(err => {
        console.error('MongoDB connection error:', err);
    });


//use task routes
app.use('/', taskRoutes); // Mounting the task routes at /tasks
//fire up the server
    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
