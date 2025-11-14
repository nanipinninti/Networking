const express = require('express')
const pool = require('./config/db.js')
const bodyParser = require('body-parser')
const cors = require('cors')

const app = express()

// Middleware to parse JSON bodies
app.use(bodyParser.json())

// handle cors error
app.use(cors(
    {
        origin: '*', // Allow requests from this origin
        methods: ['GET', 'POST'], // Allow these HTTP methods
        allowedHeaders: ['Content-Type'], // Allow these headers
    }
))

app.get("/",(req,res)=>{
    res.send("Hello World")
})

app.get("/next",async (req, res) => {
    try {
        const result = await fetch(`${process.env.BACKEND_URL_2}/next`);
        const data = await result.json();
        return res.status(200).json({
            message: "This is 1st Backend Server",
            state: data.state
        });
    } catch (error) {
        console.error("Error fetching data from backend:", error);
        res.status(500).json({ error: "Failed to fetch data from backend" });
    }
});

app.listen(3000, () => {
    console.log("Server running on PORT 3000");
})