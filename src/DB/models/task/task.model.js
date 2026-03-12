import { model, Schema, SchemaTypes } from "mongoose";

const schema = new Schema({
    title : {type : String , required : true},
    descreption : {type : String , required : true},
    userId : {type : SchemaTypes.ObjectId,ref:"User", required : true},
    status : {type : String ,enum : ["todo" , "inprogress" , "done"] , default : "todo"}
})
export const Task = model("Task",schema);