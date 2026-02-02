const express = require('express');

const app = express();

app.use(express.json());

const notes = []

app.get('/', (req, res) => {
  res.send('Hello, World!');
}); 

app.post('/notes',(req,res)=>{
    console.log(req.body)
    notes.push(req.body)
    res.send('Note received')
})

app.get('/notes',(req,res)=>{
       res.send(notes)
})

app.delete('/notes/:index',(req,res)=>{
    const index = req.params.index
    delete notes[index]
    res.send('Note deleted')
})

app.patch('/notes/:index',(req,res)=>{
  notes[req.params.index].description = req.body.description
  res.send('Note updated')  
})

module.exports = app