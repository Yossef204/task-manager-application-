import { userRepo } from "../../DB/models/user/user.repository.js";

export const checkUserExist = async (filter)=>{
    const user = await userRepo.find(filter); //{} | null
    return user;
};

export const createUser = async (data)=>{
    const user = await userRepo.create(data); // {} | null
    return user;
}