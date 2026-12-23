import dotenv from "dotenv";
import {sendMessage} from "./services/sqsServices.js"

dotenv.config();

const test = async () => {
  await sendMessage({
    event: "TASK_CREATED",
    task_id: "TSK-1001",
    title: "Learn AWS SQS",
    priority: "high",
  });
};

test();