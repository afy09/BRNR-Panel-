import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    const formData = await req.formData();

    const id_status_anggota = formData.get("id_status_anggota");

    if (id_status_anggota !== null && typeof id_status_anggota === "string") {
      const idStatusAnggotaNumber = Number(id_status_anggota);
    }

    const dataToSend = new FormData();

    // Ensure id_status_anggota is a valid value before appending
    if (id_status_anggota !== null && id_status_anggota !== undefined) {
      dataToSend.append("id_status_anggota", id_status_anggota.toString());
    } else {
      // Handle the case when id_status_anggota is null or undefined if needed
      console.error("id_status_anggota is null or undefined");
    }

    const response = await axiosInstance.put(`/brnr/v-1/administrator/user/${id}/status`, dataToSend, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json(
      {
        message: "Uploaded successfully",
        result: response.data.data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error uploading:", error);
    // return NextResponse.json({ message: "Error uploading" }, { status: 500 });
  }
}
