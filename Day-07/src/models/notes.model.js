const mongoose = require("mongoose")



const notesSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }
})

const note = mongoose.model("Note",notesSchema)


module.exports = note