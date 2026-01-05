import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { tingkat_kepengurusan_id, position_id, user_id, NIK, specific_position_id, supervisi_id, bidang_id, periode_id } = await req.json();
    if (
      typeof tingkat_kepengurusan_id !== "number" ||
      typeof position_id !== "number" ||
      typeof user_id !== "number" ||
      typeof specific_position_id !== "string" ||
      typeof periode_id !== "number" ||
      typeof NIK !== "string" ||
      (supervisi_id !== undefined && typeof supervisi_id !== "number") ||
      (bidang_id !== undefined && typeof bidang_id !== "number")
    ) {
      return NextResponse.json({ message: "Invalid or missing data" }, { status: 400 });
    }
    const dataToSend: any = {
      tingkat_kepengurusan_id,
      position_id,
      user_id,
      specific_position_id,
      periode_id,
      NIK,
    };

    if (supervisi_id !== undefined) {
      dataToSend.supervisi_id = supervisi_id;
    }

    if (bidang_id !== undefined) {
      dataToSend.bidang_id = bidang_id;
    }

    const response = await axiosInstance.post("/brnr/v-1/administrator/create-kepengurusan", dataToSend, {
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
