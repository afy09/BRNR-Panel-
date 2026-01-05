import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PATCH(req: NextRequest) {
  try {
    const formData = await req.formData();
    const product_code = formData.get("product_code") as string;
    const harga = formData.get("harga") as string;

    const dataToSend = new FormData();
    dataToSend.append("product_code", product_code);
    dataToSend.append("harga", harga);
    const response = await axiosInstance.patch(`/brnr/v-1/administrator/ppob/product-ppob/set-price`, formData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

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
