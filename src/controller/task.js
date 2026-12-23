import mysql from "mysql2";
import Promisepool from "../db/db.js";
import dotevn from "dotenv";
import { sendMessage } from "../services/sqsServices.js";

dotevn.config();

export const createTask = async (req, res) => {
  try {
    const body = req.body;
    console.log(body);
    const { title, description, priority, due_date } = body;

    if (!title || !description || !priority || !due_date) {
      return res.status(401).json({
        message: "Invalid Data/input please Check again before Retry",
      });
    }

    const tid = Math.floor(20202020 + Math.random() * 1001);

    const task_Id = `TSK-ID-A00${tid}`;
    console.log("create-TID is:", task_Id);

    const user = req.user;
    console.log("upcoming users are :- ", user);
    const user_id = req.user.id;
    console.log("upcoming user id is:-", user_id);

    // const [dbCheck] = await Promisepool.query(
    //   `SELECT title , task_id , id FROM tasks where email = ? AND user_Id = ? AND STATUS = 'pending'`,
    //   [user.email, user.user_Id],
    // );

    // console.log("checking db and data is :- ",dbCheck);

    // if (dbCheck.length !== 0) {
    //   return res.status(401).json({
    //     message:
    //       "Task Already created please Try Again later or create a diffrne tas",
    //   });
    // }

    const formattedDate = `${due_date.split("-")[2]}-${due_date.split("-")[1]}-${due_date.split("-")[0]} 00:00:00`;

    let message = {
      event: "TASK_CREATED",
      task_id: task_Id,
      title: title,
      description: description,
      priority: priority,
      due_date: formattedDate,
    };

    const [insertData] = await Promisepool.query(
      `INSERT INTO tasks
   (id, user_id, title, description, status, priority, due_date)
   VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [task_Id, user_id, title, description, "pending", priority, formattedDate],
    );

    const sqsResponse = await sendMessage(message);
    console.log("SQS Message ID:", sqsResponse.MessageId);

    return res.status(201).json({
      message: "Task Have been created and Queued Sucessfully",
    });
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);

    return res.status(500).json({
      message: "Task creation failed",
      error: error.message,
    });
  }
};
