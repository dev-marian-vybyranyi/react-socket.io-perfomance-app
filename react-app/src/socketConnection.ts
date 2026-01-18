import io from "socket.io-client";

const options = {
  auth: { token: process.env.REACT_APP_AUTH_TOKEN },
};

const socket = io(process.env.REACT_APP_SERVER_URL as string, options);

export default socket;
