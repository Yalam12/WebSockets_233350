const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http, {
  cors: { origin: "*" }
});

let onlineUsers = {};

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Usuario conectado:", socket.id);

  socket.on("setUsername", (username) => {
    onlineUsers[socket.id] = username;

    io.emit("userConnected", username);
    io.emit("onlineUsers", Object.values(onlineUsers));
  });

  socket.on("chatMessage", (data) => {
    io.emit("chatMessage", data);
  });

  socket.on("typing", (username) => {
    socket.broadcast.emit("typing", username);
  });

  socket.on("disconnect", () => {
    const username = onlineUsers[socket.id];
    delete onlineUsers[socket.id];

    io.emit("userDisconnected", username);
    io.emit("onlineUsers", Object.values(onlineUsers));
  });
});

http.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
