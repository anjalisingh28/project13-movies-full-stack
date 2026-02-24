const mongoose = require('mongoose')
const SignUpSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required :true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    otp:{
        type:String
    },
    otpExpiresAt:{
        type:Date,
    },
    isVerified :{
        type:Boolean,
        default:false,
    }
    // emailVerification :{
    //     type:Boolean,
    //     required:true,
    // },
    // created:{
    //     required:true,
    //     type:Date,
    // },
    // updated :{
    //     type:Date,
    //     required:true,
    // }
})

module.exports = mongoose.model("SignUp",SignUpSchema)