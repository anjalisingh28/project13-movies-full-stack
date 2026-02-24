const User = require("../models/signup");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

const LoginController = async(req,res)=>{
    try{

        // console.log(req.body);
        const {email,password} = req.body;
        // console.log(email,password);
        
        if(!email || !password){
            return res.status(400).json({messsge:"All fields required"});
        }

        const existingUser = await User.findOne({email});
        // console.log(existingUser);
        if(!existingUser){
            return res.status(401).json({message:"Invalid email or password"});
        }
        const validuser = await bcrypt.compare(password,existingUser.password);
        // console.log(valid);
        if(!validuser){
            return res.status(401).json({message:"invalid user"})
        }
        const token = jwt.sign(
            {
                userId :existingUser._id,
                name:existingUser.name,
                email:existingUser.email,
            },
            process.env.SECRET_KEY,
            {
                expiresIn:'1h'
            }
        )
        console.log("token is ",token);
        
        res.cookie("token",token,{
            httpOnly :true,
            secure:false,
            samSite:"lax",
            maxAge:60*60*1000,
        });
        
        return res.status(200).json({
            message:"login successful",
            // token
        })

    }
    catch(err){
        res.status(500).json({message:"server error"})
    }
}


module.exports = LoginController