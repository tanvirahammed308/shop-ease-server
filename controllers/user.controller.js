import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import  jwt from 'jsonwebtoken';
import { uploadToCloudinary } from "../utils/cloudinaryUpload.js";

//register controller

export const register =async (req,res)=>{
    try {

        const {name,email,password}= req.body;
       


        // fields validation 

        if(!name || !email || !password){

            return res.status(400).json({
                success: false,
                message:' All fields are required',
            })
        }

        // checking existing user

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                success:false,
                message:'User already exists',
            })
        }
// hash password
const hashedPassword = await bcrypt.hash(password, 10);

  // Photo Upload

let photoUrl = "";
if(req.file){
  try{
    const result = await uploadToCloudinary(req.file.buffer, "profile_photos");
    photoUrl = result.secure_url;
  } catch(err) {
    console.error("Cloudinary upload error:", err);
    return res.status(500).json({ success:false, message:"Cloudinary upload failed" });
  }
}

// create a new user



const user = new User({ 
    name,
    email,
    password: hashedPassword,
    photo:photoUrl,
 });

await user.save();

return res.status(201).json({
    success:true,
    message:'User registered successfully',
    user:{
        id: user._id,
        name: user.name,
        email: user.email,
        photo: user.photo,
        role: user.role,
    }
})




    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:'Registration filed'
        })
    }
}

//login controller

export const login = async(req,res)=>{
    try{

        const {email,password}= req.body;

        //fields validation

        if(!email || !password){
            return res.status(401).json({
                success:false,
                message:'All fields are required'
            })
        }

        //find user

        const user= await User.findOne({email})
       

        if(!user) return res.status(400).json({
            success:false,
            message:'Invalid credentials'
        })

        //compare password

          const matched = await bcrypt.compare(password, user.password)
          if(!matched) return res.status(400).json({
            success:false,
            message: 'Invalid credentials'
          })

          //generating jwt token 

          const token = await jwt.sign({
  _id:user._id,role:user.role,name:user.name,email:user.email,photo: user.photo || "",
}, process.env.JWT_SECRET, { expiresIn: '7d' });

//set token in cookie

res.cookie('token', token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'none',
  maxAge: 7 * 24 * 60 * 60 * 1000 ,
});


return res.status(200).json({
    success:true,
    user: {
        _id:user._id,
        name:user.name,
        email:user.email,
        photo:user.photo,
        role:user.role,
    },
    token
})





    }catch(error){
       /*   console.error("Login Error:", error); */
        return res.status(500).json({
            success:false,

        })
    }
}

//get profile user

export const getProfile=async(req,res)=>{

    try{

        const user=req.user;

        if(!user){
            return res.status(401).json({
                success:false,
                message: 'Unauthorized'
            })
        }

        return res.status(200).json({
            success:true,
            user:{
                _id:user._id,
                name:user.name,
                email:user.email,
                photo:user.photo,
                role:user.role,
            }
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message: 'Internal server error'
        })
    }
}

//logout controller

export const logout=async(req,res)=>{

    try{

        res.clearCookie('token',{
            httpOnly: true,
            secure:process.env.NODE_ENV === 'production',
            sameSite:'none'

        })

        return res.status(200).json({
            success:true,
            message:'logout successfully'
        })

    }catch(error){

        return res.status(500).json({
            success:false,
            message:'Internal server error'
        })
    }
}

//get all users

export const getAllUsers=async(req,res)=>{

    try{

        const users=await User.find().select('-password')

        return res.status(200).json({
            success:true,
            allUsers:users
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:'Internal server error'
        })
    }
}

//user delete by id

export const deleteUserById=async(req,res)=>{
    try{

        const {id}= req.params;

        // find user

        const user=await User.findById(id)

        if(!user){
            return res.status(404).json({
                success:false,
                message:'User not found'
            })
        }

        await user.deleteOne();

        return res.status(200).json({
            success:true,
            userId:user._id,
            message:'User deleted successfully'
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:'Internal server error'
        })
    }
}