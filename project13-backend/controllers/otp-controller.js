
const User = require("../models/signup");


const verifyOtp = async(req,res)=>{
    try{
        const {email,otp} = req.body;
        if(!email ||!otp){
            return res.status(400).json({message:"email and otp required"});
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"user not found"});
        }

        if(user.otp !== otp){
            return res.status(400).json({message:"invalid otp"})
        }

        if(user.otpExpiresAt<Date.now()){
            return res.status(400).json({message:"otp expired"})
        }

        user.isVerified = true;
        user.otp = null;
        user.otpExpiresAt = null;

        await user.save();
        res.json({message:"otp verified successfully"});

    }
    catch(err){
        res.status(500).json({message:"otp verified failed"})
        
    }
} 

module.exports = verifyOtp;