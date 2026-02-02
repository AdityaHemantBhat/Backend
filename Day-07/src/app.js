const express = require("express")

const app = express()

const note = require("./models/notes.model")

app.use(express.json())
app.post("/notes", async (req, res) => {
    try {
        const { title, description } = req.body
        const newNote = await note.create({
            title,
            description
        })
        return res.status(201).json({
            message: "Note created successfully",
            note: newNote
        })


    }
    catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err.message
        })
    }
})

app.get("/notes", async (req, res) => {
    try {
        const notes = await note.find()
        return res.status(200).json({
            message: "Notes fetched successfully",
            notes: notes
        })
    }
    catch (err) {
        return res.status(500).json({
            message: "Something went wrong",
            error: err.message
        })
    }
})



module.exports = app