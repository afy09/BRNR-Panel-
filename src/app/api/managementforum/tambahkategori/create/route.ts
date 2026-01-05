import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Gunakan req.formData() untuk mendapatkan data dari FormData
    const formData = await req.formData();

    const name = formData.get("name") as string;

    // Siapkan data yang akan dikirim
    const dataToSend = new FormData();
    dataToSend.append("name", name);

    // Kirim data menggunakan POST request
    const response = await axiosInstance.post("/brnr/v-1/administrator/category/create", dataToSend, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json(
      {
        message: "Uploaded successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error uploading:", error);
    // return NextResponse.json({ message: "Error uploading" }, { status: 500 });
  }
}
