const socketIo = require('socket.io');

const setupSocket = (server) => {
    const io = socketIo(server, {
        cors: {
            origin: "*", // Allow all origins for dev
            methods: ["GET", "POST"]
        }
    });

    io.on('connection', (socket) => {
        console.log('User Connected:', socket.id);

        // Join a specific consultation room
        socket.on('join-room', (roomId) => {
            socket.join(roomId);
            console.log(`User ${socket.id} joined room ${roomId}`);
            // Notify others in room
            socket.to(roomId).emit('user-connected', socket.id);
        });

        // Handle WebRTC Signaling Data
        socket.on('offer', (data) => {
            socket.to(data.roomId).emit('offer', data);
        });

        socket.on('answer', (data) => {
            socket.to(data.roomId).emit('answer', data);
        });

        socket.on('ice-candidate', (data) => {
            socket.to(data.roomId).emit('ice-candidate', data);
        });

        socket.on('disconnect', () => {
            console.log('User Disconnected:', socket.id);
        });
    });
};

module.exports = setupSocket;
