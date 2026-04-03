const mongoose = require('mongoose')
require('dotenv').config()

const link = process.env.url

mongoose.connect(link, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("MongoDB connection error:", err));


