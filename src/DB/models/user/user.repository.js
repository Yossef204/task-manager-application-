import { DBRepository } from "../../db.repository.js";
import { User } from "./user.model.js";

export const userRepo = new DBRepository(User);