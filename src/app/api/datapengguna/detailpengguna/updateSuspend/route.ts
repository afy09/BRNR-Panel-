import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const selectedStatus = body.status;
    const reason = body.reason;
    const id = req.nextUrl.searchParams.get("id");
    const payload = reason ? { status: selectedStatus, reason } : { status: selectedStatus };
    const response = await axiosInstance.put(`/brnr/v-1/administrator/updateStatus/${id}`, payload, {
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
    return NextResponse.json({ message: "Error uploading" }, { status: 500 });
  }
}
