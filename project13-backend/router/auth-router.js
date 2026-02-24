const express =require('express')
const router  = express.Router();
const authme = require("../middleware/authme")

const signUpcontroller = require("../controllers/signUp-controller")
const otpcontroller = require('../controllers/otp-controller')
const LoginController = require("../controllers/login-controller");
const logoutController = require('../controllers/logout-controller');
const authmeController = require('../controllers/authme-Controller');
// const User = require('../models/signup')




// router.route('/register').post((req,res)=>{
//     console.log(req.body)
//     res.status(200).json({message : req.body})
// })


router.route('/signup').post(signUpcontroller)
router.route("/verify-otp").post(otpcontroller)
router.route('/login').post(LoginController)
router.route('/logout').post(logoutController);
router.route('/me').get(authme,authmeController)
// router.route('/signup').get((req,res)=>{
//     res.send("hello this is signup")
// })

// export default router;

module.exports = router;