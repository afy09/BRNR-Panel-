import axiosInstance from "@/libs/axiosInstance";
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Gunakan req.formData() untuk mendapatkan data dari FormData
    const formData = await req.formData();

    // Ambil data dari FormData dan pastikan untuk memeriksa null
    const nomor_identitas_direktur = formData.get("nomor_identitas_direktur") as string;
    const no_npwp_direktur = formData.get("no_npwp_direktur") as string;
    const no_identitas_pic = formData.get("no_identitas_pic") as string;
    const no_npwp_pic = formData.get("no_npwp_pic") as string;
    const no_akta_perusahaan = formData.get("no_akta_perusahaan") as string;
    const nib_perusahaan = formData.get("nib_perusahaan") as string;

    const file_kartu_identitas_direktur = formData.get("file_kartu_identitas_direktur") as File | null;
    const file_npwp_direktur = formData.get("file_npwp_direktur") as File | null;
    const file_npwp_pic = formData.get("file_npwp_pic") as File | null;
    const file_kartu_identitas_pic = formData.get("file_kartu_identitas_pic") as File | null;
    const file_akta_perusahaan = formData.get("file_akta_perusahaan") as File | null;
    const file_nib_perusahaan = formData.get("file_nib_perusahaan") as File | null;

    // Siapkan data yang akan dikirim
    const dataToSend = new FormData();
    dataToSend.append("nomor_identitas_direktur", nomor_identitas_direktur);
    dataToSend.append("no_npwp_direktur", no_npwp_direktur);
    dataToSend.append("no_identitas_pic", no_identitas_pic);
    dataToSend.append("no_npwp_pic", no_npwp_pic);
    dataToSend.append("no_akta_perusahaan", no_akta_perusahaan);
    dataToSend.append("nib_perusahaan", nib_perusahaan);

    // Append file fields jika ada
    if (file_kartu_identitas_direktur) {
      dataToSend.append("file_kartu_identitas_direktur", file_kartu_identitas_direktur);
    }
    if (file_npwp_direktur) {
      dataToSend.append("file_npwp_direktur", file_npwp_direktur);
    }
    if (file_npwp_pic) {
      dataToSend.append("file_npwp_pic", file_npwp_pic);
    }
    if (file_kartu_identitas_pic) {
      dataToSend.append("file_kartu_identitas_pic", file_kartu_identitas_pic);
    }
    if (file_akta_perusahaan) {
      dataToSend.append("file_akta_perusahaan", file_akta_perusahaan);
    }
    if (file_nib_perusahaan) {
      dataToSend.append("file_nib_perusahaan", file_nib_perusahaan);
    }

    // Kirim data menggunakan POST request
    const response = await axiosInstance.post("/entreprise/upload/legalitas", dataToSend, {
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
