import { DBRepository } from "../../db.repository.js";
import { Task } from "./task.model.js";

export const taskRepo = new DBRepository(Task);