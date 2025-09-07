import mongoose, { mongo } from "mongoose"

const todoSchema= new mongoose.Schema({
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"USER"
    },
    todo:String,
    isDone:{
        type:Boolean,
        default:false
    }
},{
    timestamps:true,
})

const TODO= mongoose.model('TOOD', todoSchema);
export default TODO;