const User = require("../model/users")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const loginUser = async(req,res,next) =>{
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({
                success:false,
                message:"user does not exists"
            });
        }
        const validpassword = await bcrypt.compare(
            password,user.password
        )
        if(!validpassword) {
            return res.status(400).json({
                success:false,
                message:"Password is Incorrect"
            })
        }
        const token = jwt.sign({
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRES
        }
    )
        res.status(200).json({
            success:true,
            message:"Login Successfull",
            token :token,
            user:({
                id: user._id,
                name:user.name,
                email:user.email,
                age:user.age,
                
            })
        })

    }catch(error){
       next(error)
    }
 }
const registerUser = async(req, res,next) => {
    try {
        const {name, email, password, age} = req.body
        const hasedpassword = await bcrypt.hash(password,10);
       // if(!name || !email || !password || !age){
       //     return res.status(400).json({
       //         success : false,
        //        message : "Every field required"
        //    })
       // }
        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success : false,
                message : "User already exist",
                data: email
            })
        }
        const data = new User({
            name,
            email,
            password :hasedpassword,
            age
        })
        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        if(error.message==="validationerror"){
            res.status(400).json({
                success:false,
                message:error.message
            })
        }
        if(error.code===11000) {
            res.status(409).json({
                success:false,
                message:"email already exists"
            })
        }
        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error.message
        })
    }
}

const getusers = async(req,res,next) => {
    try {
        const users = await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }catch(error){
        next(error)
    }
}


module.exports = {registerUser,loginUser,getusers}