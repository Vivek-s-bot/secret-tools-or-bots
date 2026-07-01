const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static(__dirname));

io.on("connection", (socket) => {

    socket.on("joinRoom", (room) => {
        socket.join(room);
    });

    socket.on("chatMessage", (data) => {

        io.to(data.room).emit("chatMessage", {
            message: data.message,
            sender: data.sender
        });

    });

});

http.listen(3000, () => {
    console.log("Server Running On Port 3000");
});