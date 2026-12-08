import {createClient} from "redis";
import dotenv from "dotenv";
dotenv.config();
export const redis = createClient({
    url: process.env.REDIS_URL || "redis://localhost:6379"
})
redis.on("err",(err)=>{
    console.log("Redis error: ", err);
})