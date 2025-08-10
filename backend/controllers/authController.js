const bcrypt =require('bcrypt');
const jwt =require('jsonwebtoken');
const User =require('../models/User');
const { use } = require('react');

const generateToken=(userId)=>{
    const expIn=process.env.JWT_EXPIRES_IN || '1d';
    return jwt.sign({userId},process.env,JWT_SECRET,{expIn});
};

exports.register=async(req,res,next)=>{
    try{
        const {name,email,password}=req.body;
        if(!(name && email && password))
        {
            return res.status(400).json({message : 'Name, Email, Password required'});
        }
        if(password.length <6)
        {
            return res.status(400).json({message : 'Password must be atleast 6 characters'});
        }
        const exist =await User.findOne({email});
        if(exist)
        {
            return res.status(409).json({message:'Email Already in Use'});
        }

        const hashed=await bcrypt.hash(password,10);
        const user =new User({name,email,password:hashed});
        await user.save();

        const token = generateToken(user._id);
        res.status(201).json({message:'User Registered',
            user:{id : user._id,  name :user.name,  email:user.email},
            token
        });
    }

    catch(error)
    {
        next(error);
    }
};

exports.login= async(req,res,next)=>{
    try{
        const {email,password}=req.body;
        if(!(email && password))
        {
            return res.status(400).json({message:'Email and Password Required'});
        }

        const user = await User.findOne({email});
        if(!user)
        {
            return res.status(400).json({message:'Invalid Credantials'});
        }

        const ok = await bcrypt.compare(password,user.password);
        if(!ok)
        {
            return res.status(400).json({message:'Invalid Credantials'});
        }
        
        const token=generateToken(user._id);
        res.json({
            message:'Login Successful',
            user:{id: user._id, name: user.name, email: user.email},
            token
        });
    }
    catch(error)
    {
        next (error);
    }
};