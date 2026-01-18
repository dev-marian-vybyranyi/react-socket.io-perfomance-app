const socketMain = (io, pid) => {
  io.on("connection", (socket) => {
    let machineMacA;
    const auth = socket.handshake.auth;
    console.log(auth.token);
    if (auth.token === process.env.NODE_CLIENT_TOKEN) {
      socket.join("nodeClient");
    } else if (auth.token === process.env.REACT_CLIENT_TOKEN) {
      socket.join("reactClient");
    } else {
      socket.disconnect();
      console.log("YOU HAVE BEEN DISCONNECTED!!!");
    }
    console.log(`Someone connected on worker ${process.pid}`);
    socket.emit("welcome", "Welcome to our cluster driven socket.io server!");

    socket.on("perfData", (data) => {
      console.log("Tick...", pid, data.macA);
      if (!machineMacA) {
        machineMacA = data.macA;
        io.to("reactClient").emit("connectedOrNot", {
          machineMacA,
          isAlive: true,
        });
      }
      io.to("reactClient").emit("perfData", data);
    });

    socket.on("testConnection", (data) => {
      console.log(data);
    });
    socket.on("welcomeButton", (data) => {
      console.log(data);
    });

    socket.on("disconnect", (reason) => {
      io.to("reactClient").emit("connectedOrNot", {
        machineMacA,
        isAlive: false,
      });
    });
  });
};

module.exports = socketMain;
