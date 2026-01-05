import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

export const useSocket = (): Socket | null => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const socketInstance = io(`${process.env.SOCKET_URL}`, { transports: ["websocket"] });

    socketInstance.on("connect", () => console.log("Connected to WebSocket"));
    socketInstance.on("disconnect", () => console.log("Disconnected from WebSocket"));

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  return socket;
};
