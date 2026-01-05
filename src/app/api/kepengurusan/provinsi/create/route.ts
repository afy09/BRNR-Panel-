import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Parsing body request menjadi JSON
    const { tingkat_kepengurusan_id, position_id, province_id, user_id, NIK, specific_position_id, periode_id, bidang_id } = await req.json();

    // Validasi input
    if (
      typeof tingkat_kepengurusan_id !== "number" ||
      typeof position_id !== "number" ||
      typeof province_id !== "number" ||
      typeof user_id !== "number" ||
      typeof NIK !== "string" ||
      typeof specific_position_id !== "string" ||
      typeof periode_id !== "number" ||
      (bidang_id !== undefined && typeof bidang_id !== "number")
    ) {
      return NextResponse.json({ message: "Invalid or missing data" }, { status: 400 });
    }

    // Format data yang akan dikirim
    const dataToSend: any = {
      tingkat_kepengurusan_id,
      position_id,
      province_id,
      user_id,
      NIK,
      specific_position_id,
      periode_id,
    };

    if (bidang_id !== undefined) {
      dataToSend.bidang_id = bidang_id;
    }
    // Kirim data ke backend internal
    const response = await axiosInstance.post("/brnr/v-1/administrator/create-kepengurusan", dataToSend, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json({ message: "Uploaded successfully", result: response.data.data }, { status: 201 });
  } catch (error: any) {
    console.error("Error uploading:", error);

    // Tangkap pesan error dari backend
    const errorMessage = error.response?.data?.message || "Erorr";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
