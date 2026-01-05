import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function PUT(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  try {
    // Ambil data dari request body
    const { judul_maintenance, startTime, endTime, description, status } = await req.json();

    // Buat objek data yang akan dikirim
    const dataToSend: any = {
      judul_maintenance,
      status,
      startTime,
      endTime,
      description,
    };

    // Hapus field yang kosong atau tidak terisi
    const filteredDataToSend = Object.keys(dataToSend).reduce((acc, key) => {
      if (dataToSend[key] != null && dataToSend[key] !== "") {
        acc[key] = dataToSend[key];
      }
      return acc;
    }, {} as any);

    // Kirim data ke backend menggunakan axios
    const response = await axiosInstance.put(
      `/brnr/v-1/administrator/update-maintenance/${id}`,
      filteredDataToSend, // Kirim hanya field yang terisi
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    // Berikan respons sukses
    return NextResponse.json({ message: "Uploaded successfully", result: response.data }, { status: 201 });
  } catch (error: any) {
    console.error("Error uploading:", error);

    // Tangkap pesan error dari backend
    const errorMessage = error.response?.data?.message || "An unknown error occurred. Please try again later.";

    // Berikan respons error
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
