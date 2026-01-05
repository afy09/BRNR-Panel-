import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const selectedStatus = body.status;
    const id = req.nextUrl.searchParams.get("id");
    const response = await axiosInstance.patch(
      `/brnr/v-1/administrator/comment-video/${id}/status`,
      {
        status: selectedStatus.toUpperCase(),
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return NextResponse.json(
      {
        message: "Uploaded successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error uploading:", error);
    return NextResponse.json({ message: "Error uploading" }, { status: 500 });
  }
}
