import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = formData.get("name") as string;
    const price = formData.get("price") as string;
    const discount = formData.get("discount") as string;
    const stock = formData.get("stock") as string;
    const category = formData.get("category") as string;
    const colorVariants = formData.get("variants[colors]") as string;
    const sizeVariants = formData.get("variants[sizes]") as string;
    const description = formData.get("description");
    const mediaFiles = formData.getAll("media") as File[];

    const dataToSend = new FormData();
    dataToSend.append("name", name);
    dataToSend.append("price", price);
    dataToSend.append("discount", discount);
    dataToSend.append("stock", stock);
    dataToSend.append("category", category);
    dataToSend.append("variants[colors]", colorVariants);
    dataToSend.append("variants[sizes]", sizeVariants);
    if (description) {
      dataToSend.append("description", description);
    }
    mediaFiles.forEach((file) => {
      dataToSend.append("media", file);
    });
    const response = await axiosInstance.post("/brnr/v-1/administrator/merchandise", dataToSend, {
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

    // Tangkap pesan error dari backend
    const errorMessage = error.response?.data?.message || "Error uploading";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
