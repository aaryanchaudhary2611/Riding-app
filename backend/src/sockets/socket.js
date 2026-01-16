let io = null;

function initSocket(server) {
    const socketIO = require("socket.io");

    io = socketIO(server, {
        cors: {origin : "*"}
    });

    io.on("connection", (socket) => {
        console.log("Connected", socket.id);

        socket.on("joinRoom", (rideId) => {
            socket.join(`ride_${rideId}`);
            console.log(`J${socket.id} joined ride_${rideId}`);
        });

        socket.on("driverLocation", (data) => {
            const {rideId, driverId, lat,lng} = data;

            socket.to(`ride_${rideId}`).emit("locationUpdate",{
                driverId,
                lat,
                lng
            });
        })

        socket.on("disconnect", () => {
            console.log("Disconnected:", socket.id);
        });
    });
}

function getIO(){
    if(!io) throw new Error("Socket.io not initialized");
    return io;
}

module.exports = {initSocket,getIO};