const logoutController = (req,res)=>{
    res.clearCookie("token",{
        httpOnly:true,
        sameSite:"lax",
    });

    res.status(200).json({message:"logged out successfullly"});
}

module.exports = logoutController;