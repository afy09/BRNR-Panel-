import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Kirim data menggunakan POST request
    const id = req.nextUrl.searchParams.get("id");
    const response = await axiosInstance.post(`/brnr/v-1/administrator/kirim-link-aktivasi-anggota/${id}`);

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
