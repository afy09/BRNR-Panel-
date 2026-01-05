import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Parsing body request menjadi JSON
    const { name, start_date, end_date, tingkat_kepengurusan_id, status } = await req.json();

    // Validasi input
    if (typeof name !== "string" || typeof start_date !== "string" || typeof end_date !== "string" || typeof tingkat_kepengurusan_id !== "number" || typeof status !== "string") {
      return NextResponse.json({ message: "Invalid or missing data" }, { status: 400 });
    }

    // Format data yang akan dikirim
    const dataToSend = {
      name,
      start_date,
      end_date,
      tingkat_kepengurusan_id,
      status,
    };
    // Kirim data ke backend internal
    const response = await axiosInstance.post("/brnr/v-1/administrator/create-periode", dataToSend, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json({ message: "Uploaded successfully", result: response.data.data }, { status: 201 });
  } catch (error) {
    console.error("Error uploading:", error);
    return NextResponse.json({ message: "Error uploading", error }, { status: 500 });
  }
}
