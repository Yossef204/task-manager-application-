import { Router } from "express";
import { checkUserExist, createUser } from "./user.service.js";
const router = Router();

//create user
router.post("/create", async (req, res, next) => {
  try {
    //destruct req
    const { name, email, password } = req.body;
    //check if user exist
    const userExist = await checkUserExist({ email :{$eq : email , $exists : true ,$ne : null } });
    if (userExist) {
      throw new Error("User already exist", { cause: 409 });
    }
    //create user
    const createdUser = await createUser({ name, email, password });
    if (!createdUser) {
      throw new Error("Failed to create user", { cause: 500 });
    }
    res
      .status(201)
      .json({ message: "User created successfully", user: createdUser });
  } catch (error) {
    res.status(error.cause || 500).json({ message: error.message || "Internal Server Error" });
  }

});

export default router;
