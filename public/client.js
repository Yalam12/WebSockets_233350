const socket = io();
let username = "";

function setName() {
  username = document.getElementById("username").value;
  socket.emit("setUsername", username);
}

function send() {
  const msg = document.getElementById("m").value;
  socket.emit("chatMessage", { user: username, text: msg });
  document.getElementById("m").value = "";
}

function typing() {
  socket.emit("typing", username);
}

socket.on("chatMessage", (data) => {
  const li = document.createElement("li");
  li.textContent = data.user + ": " + data.text;
  document.getElementById("messages").appendChild(li);
});

socket.on("typing", (user) => {
  document.getElementById("typingText").textContent = user + " está escribiendo...";
  setTimeout(() => {
    document.getElementById("typingText").textContent = "";
  }, 1500);
});

socket.on("userConnected", (user) => {
  const li = document.createElement("li");
  li.textContent = "🔵 " + user + " se conectó";
  document.getElementById("messages").appendChild(li);
});

socket.on("userDisconnected", (user) => {
  const li = document.createElement("li");
  li.textContent = "🔴 " + user + " se desconectó";
  document.getElementById("messages").appendChild(li);
});

socket.on("onlineUsers", (list) => {
  const ul = document.getElementById("userList");
  ul.innerHTML = "";
  list.forEach(u => {
    const li = document.createElement("li");
    li.textContent = u;
    ul.appendChild(li);
  });
});
