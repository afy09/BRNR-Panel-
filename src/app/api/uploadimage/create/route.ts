import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const title = formData.get("title") as string;
    const mediaFiles = formData.getAll("media") as File[]; // Ambil semua file

    const dataToSend = new FormData();
    dataToSend.append("title", title);
    mediaFiles.forEach((file) => {
      dataToSend.append("media", file);
    });

    const response = await axiosInstance.post("/brnr/v-1/administrator/unggah-media", dataToSend, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return NextResponse.json(
      {
        message: "Uploaded successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error uploading:", error);
    const errorMessage = error.response?.data?.message || "Error uploading";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
