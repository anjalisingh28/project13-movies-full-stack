// const MONGO_URI  = require("./env")
const mongoose = require("mongoose")

const URI = process.env.MONGO_URI;

const connectDb = async()=>{
    try{
        await mongoose.connect(URI);
        console.log("connection  successful to db");
        

    }catch(err){
        console.error("database connection fails");
        process.exit(1);
        
    }
}

module.exports = connectDb;
