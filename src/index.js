import express from 'express'
import { taskRouter, userRouter } from './modules/index.js';
import { connectDB } from './DB/connection.js';
import mongoose from 'mongoose';
const app = express()
const port = 3000

app.use(express.json());
connectDB();

app.use("/user",userRouter);
app.use("/task",taskRouter);

app.listen(port, () => console.log(`Example app listening on port ${port}!`))