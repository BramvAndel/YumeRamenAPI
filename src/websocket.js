const { Server } = require("socket.io");

let io;

function initWebSocket(server) {
  io = new Server(server, {
    cors: {
      origin: [
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:5501",
        "http://127.0.0.1:5501",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://yume-dash.bram-jesse.sd-lab.nl",
        process.env.FRONTEND_URL || "http://localhost:3000",
      ],
      credentials: true,
      methods: ["GET", "POST"],
    },
    transports: ["websocket", "polling"],
    allowEIO3: true,
  });

  io.on("connection", (socket) => {
    console.log("WebSocket client connected", socket.id);
    console.log("Client handshake:", socket.handshake.headers.origin);

    // Example: join a room for order updates
    socket.on("joinOrderRoom", (orderId) => {
      console.log(`Socket ${socket.id} joining order room: order_${orderId}`);
      socket.join(`order_${orderId}`);
    });

    // Example: leave a room
    socket.on("leaveOrderRoom", (orderId) => {
      console.log(`Socket ${socket.id} leaving order room: order_${orderId}`);
      socket.leave(`order_${orderId}`);
    });

    socket.on("error", (error) => {
      console.error("Socket error:", error);
    });

    socket.on("disconnect", (reason) => {
      console.log("WebSocket client disconnected", socket.id, "Reason:", reason);
    });
  });

  io.engine.on("connection_error", (err) => {
    console.error("WebSocket connection error:", err);
  });
}

function emitOrderStatusUpdate(orderId, status) {
  if (io) {
    io.to(`order_${orderId}`).emit("order:statusUpdate", { orderId, status });
  }
}

function emitNewOrder(order) {
  if (io) {
    io.emit("order:new", order);
  }
}

module.exports = {
  initWebSocket,
  emitOrderStatusUpdate,
  emitNewOrder,
};
