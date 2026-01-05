export interface DataTransaksiPpobDetail {
  nominal: number;
  status: string;
  operator: string;
  idpelanggan: string;
  product_code: string;
}

// PULSA
export interface DataTransaksiPpobPulsa {
  total_data_pulsa: number;
  current_page_pulsa: number;
  total_page_pulsa: number;
  limit: number;
  data: DataTransaksiPpobDetail[];
}

// PAKET DATA
export interface DataTransaksiPpobData {
  total_data_data: number;
  current_page_data: number;
  total_page_data: number;
  limit: number;
  data: DataTransaksiPpobDetail[];
}

// PDAM
export interface DataTransaksiPpobPdam {
  total_data_pdam: number;
  current_page_pdam: number;
  total_page_pdam: number;
  limit: number;
  data: DataTransaksiPpobDetail[];
}

// PLN
export interface DataTransaksiPpobPln {
  total_data_pln: number;
  current_page_pln: number;
  total_page_pln: number;
  limit: number;
  data: DataTransaksiPpobDetail[];
}

// TELEPON
export interface DataTransaksiPpobTelepon {
  total_data_telepon: number;
  current_page_telepon: number;
  total_page_telepon: number;
  limit: number;
  data: DataTransaksiPpobDetail[];
}

// INTERNET
export interface DataTransaksiPpobInternet {
  total_data_internet_kabel: number;
  current_page_internet_kabel: number;
  total_page_internet_kabel: number;
  limit: number;
  data: DataTransaksiPpobDetail[];
}

// BPJS
export interface DataTransaksiPpobBpjs {
  total_data_bpjs: number;
  current_page_bpjs: number;
  total_page_bpjs: number;
  limit: number;
  data: DataTransaksiPpobDetail[];
}

export interface SummaryPpob {
  data: {
    total_keuntungan: {
      value: number;
      persen: number;
    };
    total_penghasilan: {
      value: number;
      persen: number;
    };
    pendapatanTransaksi: {
      nama: string;
      jumlah: number;
      naik: {
        value: number;
        persen: number;
      };
    }[];
  };
}

// ============================================= //
// =============== ATUR HARGA ================== //
// ============================================= //

// pulsa
export interface AturHargaPulsa {
  id: number;
  operatorName: string;
  product_code: string;
  hargaJual: number;
  hargaModel: number;
  margin: number;
  icon: string;
  value: number;
  description: string;
  createdAt: string;
}

export interface DataAturHargaPulsa {
  total_data: number;
  current_page: string;
  total_page: number;
  limit: number;
  data: AturHargaPulsa[];
}

// paket data
export interface AturHargaPaketData {
  id: number;
  operatorName: string;
  product_code: string;
  hargaJual: number;
  hargaModel: number;
  margin: number;
  icon: string;
  value: number;
  description: string;
  createdAt: string;
}

export interface DataAturHargaPaketData {
  total_data: number;
  current_page: string;
  total_page: number;
  limit: number;
  data: AturHargaPaketData[];
}

// paket data
export interface AturHargaProdukPpob {
  id: number;
  jenis: string;
  product_code: string;
  nama: string;
  hargaJual: number;
  hargaModel: number;
  margin: number;
  icon: string;
}

export interface DataAturHargaProdukPpob {
  total_data: number;
  current_page: string;
  total_page: number;
  limit: number;
  data: AturHargaProdukPpob[];
}

// ============================================= //
// =============== KOIN KOMISI ================== //
// ============================================= //

// export interface DataKoinKomisi {
//   id: number;
//   nilai_koin: string;
//   userId: number;
//   created_at: string;
//   type: string;
//   user: {
//     name: string;
//   };
// }

export interface DataKoinKomisiDPP {
  id: number;
  jenis: string;
  amount: number;
  created_at: string;
  distributeTo: {
    to: string;
  };
  transaksiId: number;
  createdAt: string;
  transaksi: {
    ppob_type: {
      id: number;
      name: string;
    };
    jumlah_transaksi: number;
  };
}
