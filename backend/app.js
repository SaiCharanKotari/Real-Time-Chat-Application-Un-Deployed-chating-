const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const router = require('./src/router/router');

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
})
io.on('connection', (socket) => {
  console.log('New User Connected', socket.id);

  socket.on('chatMessage', (data) => {
    console.log("message is", data);

    io.emit('chatMessage', data);
  })

  socket.on('disconnect', () => {
    console.log("User Disconnected", socket.id)
  });
});

app.use(cors());
app.use(express.json());
app.use('/', router);


server.listen(5000, () => {
  console.log("successfully listening to port 5000");
})