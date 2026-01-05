import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PATCH(req: NextRequest) {
  try {
    const formData = await req.formData();

    const status = formData.get("status") as string;
    const id = req.nextUrl.searchParams.get("id");

    const dataToSend = new FormData();
    dataToSend.append("status", status);

    const response = await axiosInstance.patch(`/brnr/v-1/administrator/management-forum/edit/${id}`, dataToSend, {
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
