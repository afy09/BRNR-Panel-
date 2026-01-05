import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Gunakan req.formData() untuk mendapatkan data dari FormData
    const formData = await req.formData();

    // Ambil data dari FormData dan pastikan untuk memeriksa null
    const nomor_rekening = formData.get("nomor_rekening") as string;
    const nama_pemilik = formData.get("nama_pemilik") as string;
    const nama_bank = formData.get("nama_bank") as string;
    const kantor_cabang = formData.get("kantor_cabang") as string;

    // Siapkan data yang akan dikirim
    const dataToSend = new FormData();
    dataToSend.append("nomor_rekening", nomor_rekening);
    dataToSend.append("nama_pemilik", nama_pemilik);
    dataToSend.append("nama_bank", nama_bank);
    dataToSend.append("kantor_cabang", kantor_cabang);

    // Kirim data menggunakan POST request
    const response = await axiosInstance.post("/entreprise/tambah/rekening", dataToSend, {
      headers: {
        "Content-Type": "multipart/form-data", // Pastikan header ini disertakan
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
    // return NextResponse.json({ message: "Error uploading" }, { status: 500 });
  }
}
