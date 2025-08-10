const mongoose=require('mongoose');

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:[true,'Name required']
    },
    email:{
        type:String,
        required:[true,'Email Required'],
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:[true,'Password Required']
    }
},
{timestamps:true
});

module.exports=mongoose.model('User',userSchema);