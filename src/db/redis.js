import { createClient } from "redis";

import dotenv from "dotenv"
dotenv.config()

const redisUrl = process.env.REDIS_URL

const RedisClient = createClient({
    url: redisUrl
})

RedisClient.on('connect', () => {
    console.log('⚡ Connected to Redis Cache');
})

RedisClient.on('error', (err) => {
    console.error('❌ Redis Client Error:', err)
})

await RedisClient.connect()

export {RedisClient}