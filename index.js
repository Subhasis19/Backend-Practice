require ('dotenv').config()
const express = require('express')
// import express from "express"
const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/new',(req ,res ) =>{
    res.send("This is my new res.")
} )

app.get('/login',(req , res )=> {
    res.send('<h1>Please Login</h1>')
})

app.get('/in',(req, res) => {
    res.send('<h2>Hello This is the in page .</h2>')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
