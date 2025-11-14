const express = require('express')
const cors = require('cors')

const app = express()


// handle cors error
app.use(cors(
    {
        origin: '*', // Allow requests from this origin
        methods: ['GET', 'POST'], // Allow these HTTP methods
        allowedHeaders: ['Content-Type'], // Allow these headers
    }
))

app.get("/",(req,res)=>{
    res.send("This is 2nd Backend Server")
})

let state = 0;

app.get("/next" ,(req,res)=>{
    state++;
    res.status(200).json({
        message: "This is 2nd Backend Server",
        state: state
    })
})
app.listen(3000,()=>{
    console.log("Server running on PORT 3000")
})