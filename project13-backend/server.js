const express = require("express");
require("dotenv").config();

const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();
const router  = require("./router/auth-router");
const connectDb = require("./utils/db");

const corsOptions = {
    origin:"http://localhost:4000",
    credentials:true,
}

const port = process.env.PORT;  

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json())
app.use('/auth',router)


connectDb().then(()=>{

    app.listen(port,()=>{
        console.log(`sever is running on port ${port}`); 
    });
});
