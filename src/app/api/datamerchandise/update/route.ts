import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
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

    if (name) dataToSend.append("name", name);
    if (price) dataToSend.append("price", price);
    if (discount) dataToSend.append("discount", discount);
    if (stock) dataToSend.append("stock", stock);
    if (category) dataToSend.append("category", category);
    if (colorVariants) dataToSend.append("variants[colors]", colorVariants);
    if (sizeVariants) dataToSend.append("variants[sizes]", sizeVariants);
    if (description) dataToSend.append("description", description);

    if (mediaFiles.length > 0) {
      mediaFiles.forEach((file) => {
        dataToSend.append("media", file);
      });
    }
    const response = await axiosInstance.put(`/brnr/v-1/administrator/merchandise/${id}`, dataToSend, {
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
    const errorMessage = error.response?.data?.message || "Erorr";

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
