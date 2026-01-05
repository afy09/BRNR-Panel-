import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PATCH(req: NextRequest) {
  try {
    const menuAccessId = req.nextUrl.searchParams.get("menuAccessId");
    if (!menuAccessId) {
      return NextResponse.json({ message: "menuId is required" }, { status: 400 });
    }
    // Parse the request body
    const body = await req.json();
    const response = await axiosInstance.patch(`/brnr/v-1/administrator/menu-access/${menuAccessId}`, {
      isActive: body.isActive,
    });

    return NextResponse.json(
      {
        message: "Updated successfully",
        result: response.data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating:", error);
    return NextResponse.json({ message: "Error updating", error }, { status: 500 });
  }
}
