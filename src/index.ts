import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import authRouter from "./routes/auth.js";
import bookRouter from "./routes/books.js";
import userBookRouter from "./routes/userBook.js";
import reviewRouter from "./routes/review.js";
import userRouter from "./routes/user.js";
import notificationRoutes from "./routes/notification.js";

import { errorHandler } from "./middlewares/error.js";

import dotenv from "dotenv";
dotenv.config();
const PORT = process.env.PORT || 8000;

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

//Routes
app.use("/api/auth", authRouter);
app.use("/api/books", bookRouter);
app.use("/api/user-books", userBookRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/users", userRouter);
app.use("/api/notifications", notificationRoutes);

app.use(errorHandler);

app.listen(PORT, () => console.log("Server Started Successfully"));
