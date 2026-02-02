const express = require('express')

const app  = express()

app.use(express.json());//middleware to read json data for express without this it will be undefined which you pass in req.body
const notes = []

app.post('/notes',(req,res)=>{
    console.log(req.body)
    notes.push(req.body)
    res.send('Note created')
})
app.get('/notes',(req,res)=>{
    res.send(notes)
})
app.listen(3000,()=>{
    console.log("server is running on port 3000")    
})