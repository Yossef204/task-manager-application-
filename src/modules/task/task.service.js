import { taskRepo } from "../../DB/models/task/task.repository.js";

export const createTask = async (data) => {
  const task = await taskRepo.create(data); // {} | null
  return task;
};

export const getAllTasks = async (filter) => {
  const task = await taskRepo
    .aggregate([
      {
        $match: filter,
      },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: "$user",
      },
      {
        $project: { "user.password": 0 },
      },
    ])
  return task;
};
