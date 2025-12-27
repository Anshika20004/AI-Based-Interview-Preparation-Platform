// backend/server.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import userRoutes from "./routes/userRoutes.js";

connectDB();

const app = express();

// Core middleware
app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5178",
    ],
    credentials: true,
  })
);

// Test root
app.get("/", (req, res) => {
  res.send("SERVER OK");
});

// REST routes
app.use("/api/auth", authRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/user", userRoutes);

// ---- Socket.IO setup ----
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5178",
    ],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("socket connected:", socket.id);

  socket.on("joinInterview", ({ interviewId, userId }) => {
    socket.join(interviewId);
    console.log(userId, "joined", interviewId);
  });

  socket.on("chatMessage", ({ interviewId, user, text }) => {
    io.to(interviewId).emit("chatMessage", {
      user,
      text,
      createdAt: new Date().toISOString(),
    });
  });

  socket.on("disconnect", () => {
    console.log("socket disconnected:", socket.id);
  });
});

// ---- Start server ----
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`SERVER RUNNING ON ${PORT}`);
  console.log("✅ MongoDB Connected");
});
