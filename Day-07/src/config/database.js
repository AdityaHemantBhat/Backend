const mongoose = require("mongoose")

let connectToDb = ()=>{
    mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("Connected to MongoDB");
    })
    .catch((error)=>{
        console.log("Error Connecting to MongoDB",error);
        
    })
}

module.exports = connectToDb