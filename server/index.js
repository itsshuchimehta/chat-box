const express = require("express");
const socketio = require("socket.io");
const http = require("http");

const PORT = process.env.PORT || 5001;
const router = require("./router");

const app = express();

const server = http.createServer(app);
const io = socketio(server, {
  cors: {
    origin: "http://localhost:3000", // Make sure this matches your React app's URL
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  socket.on("join", ({ name, room }, callback) => {
    console.log(name, room);
  });
  console.log("We have a new connection!!!!");

  socket.on("disconnect", () => {
    console.log("User has left!!!");
  });
});

app.use(router);
server.listen(PORT, () => console.log(`Server has started on port ${PORT}`));
