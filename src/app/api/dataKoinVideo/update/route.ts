import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    const { name, amount, price, status } = await req.json();
    const dataToSend: any = {};
    if (name !== undefined) {
      dataToSend.name = name;
    }
    if (amount !== undefined) {
      dataToSend.amount = amount;
    }
    if (status !== undefined) {
      dataToSend.status = status;
    }
    if (price !== undefined) {
      dataToSend.price = price;
    }

    const response = await axiosInstance.put(`/brnr/v-1/administrator/coin/${id}`, dataToSend, {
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
