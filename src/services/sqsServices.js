import { SQSClient , SendMessageCommand , ReceiveMessageCommand } from "@aws-sdk/client-sqs";

import dotenv from "dotenv"
dotenv.config()

export const sqsClient = new SQSClient({
    region: process.env.AWS_REGION
})

export const sendMessage = async (message) => {
  try {
    const command = new SendMessageCommand({
      QueueUrl: process.env.SQS_QUEUE_URL,
      MessageBody: JSON.stringify(message),
    });

    const response = await sqsClient.send(command);

    console.log("Message sent successfully:", response.MessageId);

    return response;
  } catch (error) {
    console.error("SQS Error:", error);
    throw error;
  }
};