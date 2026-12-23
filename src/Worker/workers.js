import dotenv from "dotenv";
import { ReceiveMessageCommand,DeleteMessageCommand} from "@aws-sdk/client-sqs";
import { sqsClient } from "../services/sqsServices.js";
dotenv.config();

const QUEUE_URL = process.env.SQS_QUEUE_URL;

const startWorker = async () => {
  console.log("🚀 Task Worker Started...");

  while (true) {
    try {
      const command = new ReceiveMessageCommand({
        QueueUrl: QUEUE_URL,
        MaxNumberOfMessages: 10,
        WaitTimeSeconds: 20,
        VisibilityTimeout: 30,
      });

      const response = await sqsClient.send(command);

      const messages = response.Messages || [];

      for (const message of messages) {
        try {
          const event = JSON.parse(message.Body);

          console.log("Received event:", event);

          const deleteCommand = new DeleteMessageCommand({
            QueueUrl: QUEUE_URL,
            ReceiptHandle: message.ReceiptHandle,
          });

          await sqsClient.send(deleteCommand);

          console.log("Message processed and deleted!");
        } catch (error) {
          console.error("Message processing failed:", error.message);
        }
      }
    } catch (error) {
      console.error("Worker error:", error.message);

      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
};

startWorker();
