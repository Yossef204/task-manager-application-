// import { MongoClient } from "mongodb";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
// export const client = new MongoClient(process.env.DB_HOST);

// export const connectDB = ()=>{
//     client.connect().then(()=>{
//         console.log("Connected to database successfully");
//     }).catch((err)=>{
//         console.log("Error connecting to database", err);
//     })
// }

// export const db = client.db("trello");


export const connectDB = ()=>{
    mongoose.connect(process.env.DB_HOST_TRELLO).then(()=>{
        console.log("Connected to database successfully");
    }).catch((err)=>{
        console.log("Error connecting to database", err);
    })
}