export interface DataUser {
  dataDokumenPerusahaan?: {
    _id: string;
    id_user_entreprise: {
      email_perusahaan: string;
      phone_perusahaan: string;
    };
    nama_perusahaan: string;
    phone_perusahaan: string;
    id_kategori_perusahaan: {
      nama_kategori: string;
    };
    nama_aplikasi: string;
    logo_aplikasi: string;
    link_aplikasi: string;
    file_npwp_perusahaan: string;
    no_identitas_pic: string;
    file_kartu_identitas_pic: string;
    no_npwp_pic: string;
    file_npwp_pic: string;
    alamat: string;
    status: string;
    is_verified: boolean;
    createdAt: string; // Consider using Date type if you prefer
    updatedAt: string; // Consider using Date type if you prefer
    kode_perusahaan: string;
    __v: number;
  };
  dataDokumenPimpinanDirektur?: {
    _id: string;
    id_entreprise: string;
    nama_direktur: string;
    nama_penanggung_jawab: string;
    email_direktur: string;
    phone_direktur: string;
    is_verified: boolean;
    __v: number;
  } | null; // Optional
  dataDokumenLegalitas?: any | null; // Optional, use appropriate type if known
  dataRekening?: any | null; // Optional, use appropriate type if known
}
[];

export interface DataProfileUser {
  username: string;
  photo_profile: string;
  is_verified: boolean;
  email_perusahaan: string;
  direktur: string;
  kode_perusahaan: string;
  phone_perusahaan: string;
  nama_aplikasi: string;
}
