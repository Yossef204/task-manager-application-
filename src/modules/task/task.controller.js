import { Router } from "express";
import { checkUserExist } from "../user/user.service.js";
import { createTask, getAllTasks } from "./task.service.js";
// import { ObjectId } from "mongodb";
const router = Router();

// add task --> title , descreption , userId , status
router.post("/add", async (req, res, next) => {
  try {
    //destruct req
    let { title, descreption, userId, status } = req.body;
    //check if user exist
    const userExist = await checkUserExist({ _id: userId });
    if (!userExist) {
      throw new Error("User not exist", { cause: 404 });
    }
    //prepare task data
    // userId = new ObjectId(userId);
    //create task
    const createdTask = await createTask({
      title,
      descreption,
      userId,
      status,
    });
    if (!createdTask) {
      throw new Error("Failed to create task", { cause: 500 });
    }
    res
      .status(201)
      .json({ message: "Task created successfully", task: createdTask });
  } catch (error) {
    res.status(error.cause || 500).json({ message: error.message || "Internal Server Error" });
  }
});


router.get("/",async (req,res,next)=>{
    try {
        const allTasks = await getAllTasks({});
        if(!allTasks || allTasks.length === 0){
            return res.status(404).json({ message: "No tasks found" });
        }
        res.status(200).json({ message: "Tasks retrieved successfully", tasks: allTasks });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
})







export default router;


