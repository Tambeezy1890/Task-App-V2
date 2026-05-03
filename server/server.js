import express from "express";
import cors from "cors";
import { PORT } from "./config/env.js";
import connectToMongoDB from "./config/mongodb.js";
import errorMiddleWare from "./middleware/error.middleware.js";
import authRoute from "./routes/auth.route.js";
import taskRouter from "./routes/task.route.js";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["PUT", "PATCH", "POST", "GET", "DELETE"],
    credentials: true,
  }),
);
app.get("/", (req, res) => {
  res.send("Server is Live");
});
app.use("/auth", authRoute);
app.use("/tasks", taskRouter);

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
  connectToMongoDB();
});
app.use(errorMiddleWare);
