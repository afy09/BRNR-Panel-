import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { status } from "nprogress";

export async function PUT(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    const { name, email, role_id, status } = await req.json();
    const dataToSend: any = {
      status,
    };
    if (role_id !== undefined) {
      dataToSend.name = role_id;
    }
    if (name !== undefined) {
      dataToSend.name = name;
    }
    if (email !== undefined) {
      dataToSend.email = email;
    }

    const response = await axiosInstance.put(`/brnr/v-1/administrator/admin/${id}`, dataToSend, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json({ message: "Uploaded successfully", result: response.data }, { status: 201 });
  } catch (error: any) {
    console.error("Error uploading:", error);

    // Tangkap pesan error dari backend
    const errorMessage = error.response?.data?.message || "An unknown error occurred. Please try again later.";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
