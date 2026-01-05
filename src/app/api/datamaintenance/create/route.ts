import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { judul_maintenance, startTime, endTime, description, status } = await req.json();
    const dataToSend: any = {
      judul_maintenance,
      status,
      startTime,
      endTime,
      description,
    };

    const response = await axiosInstance.post("/brnr/v-1/administrator/create-maintenance", dataToSend, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json({ message: "Uploaded successfully", result: response.data }, { status: 201 });
  } catch (error: any) {
    console.error("Error uploading:", error);

    // Tangkap pesan error dari backend
    const errorMessage = error.response?.data?.message || "An unknown error occurred. Please try again later.";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
