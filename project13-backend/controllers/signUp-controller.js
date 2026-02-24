const User = require("../models/signup")
const bcrypt = require("bcrypt")
const generateOtp = require("../utils/generateOtp");
const sendEmail = require("../utils/sendEmail")


const signUpcontroller = async(req,res)=>{
    try{
        const {name,email,password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({message:"all field required"})
        }
        
        // check if the user exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"user already exists"})
        }

        // create a new user to save in database
        const saltRound = 10;
        const hashedPassword = await bcrypt.hash(password,saltRound);
        const otp = generateOtp();

        const user = await User.create({
            name,
            email,
            password:hashedPassword,
            otp,
            otpExpiresAt: new Date(Date.now() + 5*60*1000),
        });

        await sendEmail(email,otp);
        // console.log(user);
        res.status(201).json({
            message:"signup successful,otp sent to email",
            email,
            // user
        })

    }
    catch(err){
        res.status(500).json({message:"server error"})
    }
}

module.exports = signUpcontroller;