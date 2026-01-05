"use server";
import { Server as IOServer } from "socket.io";
import type { NextApiRequest, NextApiResponse } from "next";
import { NextApiResponseServerIO } from "@/models/socket";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Gunakan assertion `(res.socket as any)` untuk menghindari error TypeScript
  const resSocket = res as NextApiResponseServerIO;

  if (!(resSocket.socket as any).server.io) {
    console.log("Menginisialisasi WebSocket...");

    const io = new IOServer((resSocket.socket as any).server, {
      path: "/api/socketio",
      cors: { origin: "*" },
    });

    io.on("connection", (socket) => {
      console.log("User connected:", socket.id);

      socket.on("leaveRoom", ({ roomId, userId, role }) => {
        if (role === "host") {
          io.to(roomId).emit("leaveRoom", { isHostActive: false });
        }
        socket.leave(roomId);
      });

      socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
      });
    });

    // Simpan instance io di server untuk mencegah inisialisasi ganda
    (resSocket.socket as any).server.io = io;
  }

  res.end();
}
