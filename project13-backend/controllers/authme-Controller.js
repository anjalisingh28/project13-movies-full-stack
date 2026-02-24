const authmeController = (req,res)=>{
    const {userId,name,email} = req.user;
    console.log("id is" , userId, "name is", name,"email is ",email);
    res.status(200).json({message:"name,email,id successfully fetched from token"},{userId,name,email});
};

module.exports = authmeController;