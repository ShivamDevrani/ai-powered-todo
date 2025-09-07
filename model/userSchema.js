import mongoose from 'mongoose'

const userSchema= new mongoose.Schema({
    name:String,
    email:String,
    password:String,
})

const USER= mongoose.model('USER', userSchema);

export default USER;

