// importings
import express, { urlencoded } from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// load env
dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server);

// Middlewares
app.set("port", process.env.PORT || 8000);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.get("/home", (req, res) => {
  return res.send({ hello: "world" });
});

const start = async () => {
  // server listen
  server.listen(8000, () => {
    console.log("listening");
  });
  // mongo connections
  const connectDB = async () => {
    try {
      await mongoose.connect(process.env.MONGO_URL);
      console.log("✅ MongoDB Connected");
    } catch (error) {
      console.error("❌ MongoDB Connection Error:", error.message);
    }
  };
  connectDB();
};
start();
