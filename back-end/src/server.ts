import express , {Request , Response} from "express";
import rootRouter from "./Routes/index";
import cors from "cors";
import { StatusCodes } from 'http-status-codes';
import { redis } from "./config/redis";

const app = express();

const PORT = 5000;
app.use(cors()); // dùng để cho phép front-end gọi vào API (nếu khác port)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(`/api`, rootRouter)
// Fallback khi gọi sai route
app.use((req: Request, res: Response) => {
  res.status(StatusCodes.NOT_FOUND).json({
    message: `Không tìm thấy endpoint: ${req.method} ${req.originalUrl}`,
  });
});
async function startServer(){
  await redis.connect();
  app.listen(PORT,()=>{
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
  })
}
startServer().catch((err)=>{
  console.error("Lỗi khi khởi động server: ", err);
  process.exit(1);
});