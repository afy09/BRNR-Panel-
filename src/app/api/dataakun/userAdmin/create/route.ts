import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, role_id, password, password_confirm, status } = await req.json();
    const dataToSend: any = {
      name,
      email,
      role_id,
      password,
      password_confirm,
      status,
    };

    const response = await axiosInstance.post("/brnr/v-1/administrator/admin", dataToSend, {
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
