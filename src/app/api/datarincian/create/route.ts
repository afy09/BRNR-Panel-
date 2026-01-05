import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Gunakan req.formData() untuk mendapatkan data dari FormData
    const formData = await req.formData();

    const dataToSend = {
      password: formData.get("password") as string,
      kompirmasiPassword: formData.get("kompirmasiPassword") as string,
    };

    // Kirim data menggunakan POST request
    const response = await axiosInstance.post("/brnr/v-1/administrator/create-password", dataToSend, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Mengembalikan respons jika berhasil
    return NextResponse.json(
      {
        message: "Uploaded successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error uploading:", error);
    return NextResponse.json(
      {
        message: "Error uploading",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
