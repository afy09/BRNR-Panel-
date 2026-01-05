import { Server as NetServer } from "http";
import { Socket } from "net"; // Penting untuk memperbaiki error
import { NextApiResponse } from "next";
import { Server as IOServer } from "socket.io";

// Pastikan kita menambahkan `Socket` ke dalam definisi
export interface SocketServer extends NetServer {
  io?: IOServer;
}

export interface NextApiResponseServerIO extends NextApiResponse {
  socket: Socket & { server: SocketServer }; // Mengatasi error `server` tidak ada di `socket`
}
