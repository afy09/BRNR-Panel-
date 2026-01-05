import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const response = await axiosInstance.post(`/brnr/v-1/administrator/ppob/synchronize-ppob`);
    return NextResponse.json(
      {
        message: "Event updated successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error uploading:", error);
    const errorMessage = error.response?.data?.message || "Erorr";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
