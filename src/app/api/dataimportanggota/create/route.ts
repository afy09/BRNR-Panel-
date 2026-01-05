import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Ambil data JSON dari request body
    const dataToSend = await req.json();

    // Validasi data jika diperlukan
    if (!Array.isArray(dataToSend)) {
      return NextResponse.json({ message: "Invalid request body format, expected an array." }, { status: 400 });
    }

    // Validasi format setiap objek dalam array
    const isValid = dataToSend.every((item) => typeof item.name === "string" && typeof item.email === "string" && typeof item.phone === "string");

    if (!isValid) {
      return NextResponse.json({ message: "Invalid data format, expected fields: name, email, phone." }, { status: 400 });
    }

    // Kirim data ke endpoint backend
    const response = await axiosInstance.post("/brnr/v-1/administrator/aktivasi-anggota", dataToSend, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Cek status respons dari backend
    if (response.status !== 200) {
      return NextResponse.json(
        {
          message: "Backend responded with an error.",
          backendStatus: response.status,
          backendMessage: response.data,
        },
        { status: response.status }
      );
    }

    // Kembalikan respons jika berhasil
    return NextResponse.json(
      {
        message: "Uploaded successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error uploading:", error);

    // Tangkap error dari axios dan beri respons yang jelas
    if (error.response) {
      return NextResponse.json(
        {
          message: "Error from backend",
          backendStatus: error.response.status,
          backendMessage: error.response.data,
        },
        { status: error.response.status }
      );
    }

    // Kembalikan error lainnya
    return NextResponse.json(
      {
        message: "Error uploading",
        error: error.message || "Unknown error",
      },
      { status: 500 }
    );
  }
}
