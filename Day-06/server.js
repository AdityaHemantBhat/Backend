const app = require('./src/app')
const mongoose = require('mongoose')



let connectToDB = () =>{
    mongoose.connect('mongodb+srv://adityabhat242_db_user:pZXa0frYH4dhzHdl@cluster0.zhumybz.mongodb.net/day-07')
    .then(()=>{
    console.log('Connected to MongoDB');
    })
    .catch((error)=>{
        console.log('Error Connecting to MongoDB',error);
        
    })
}

connectToDB();

app.listen(3000,()=>{
    console.log('Sever is running on port 3000');
    
})