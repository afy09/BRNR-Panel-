export interface DetailKepengurusan {
  user: {
    name: string;
    email: string;
    phone: string;
    profile: {
      profile_url: string;
    };
  };
  specific_position: {
    specific_name: string;
  };
  position: {
    position_name: string;
  };

  membership_card: {
    membership_number: string;
  };
  NIK: string;
}

export interface position {
  id: number;
  position_name: string;
}

export interface user {
  id: number;
  name: string;
  phone: string;
  membership_card: membership_card;
}

export interface membership_card {
  membership_number: string;
}

export interface specific_position {
  id: number;
  specific_name: string;
}

export interface kepengurusan {
  tingkat_kepengurusan: tingkat_kepengurusan;
}

export interface tingkat_kepengurusan {
  id: number;
  specific_name: string;
  location: location;
}

export interface location {
  id: number;
  name: string;
}

export interface DataNasional {
  id: number;
  kepengurusan_id: number;
  position_id: string;
  birth_day: string;
  number_of_children: number;
  religion_id: number;
  position: position;
  user: user;
  specific_position: specific_position;
  location: location;
  kepengurusan: {
    tingkat_kepengurusan: {
      location: {
        id: number;
        name: string;
      };
    };
  };
}

export interface DataKepengurusan {
  currentPage: string;
  totalPage: number;
  totalData: number;
  data: DataNasional[];
}

// SEARCH NO ANGGOTA
export interface DataSeacrhNoAnggota {
  id: number;
  name: string;
  membershipNumber: string;
  endpoint_search: string;
}

// PERIODE //
export interface PeriodeYear {
  id: number;
  name_year: string;
}

export interface ListPeriode {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
}

// TAMBAH NASIONAL

export interface DataSeacrhNasional {
  id: number;
  name: string;
  email: string;
  ktp: string;
  phone: string;
  full_address: string;
  membershipNumber: string;
}

export interface DataPosisition {
  id: number;
  position_name: number;
}

// REGIONALL
export interface DataRegional {
  id: number;
  name: string;
}

// PROVINSI
export interface DataProvinsi {
  id: number;
  name: string;
  regional_id: number;
}

// KABUPATEN

export interface DataDetailKab {
  id: number;
  name: string;
  province_id: number;
  province: {
    id: number;
    name: string;
  };
}
export interface DataKabupaten {
  current_page: number;
  total_data: number;
  total_page: number;
  limit: number;
  data: DataDetailKab[];
}

// KECAMATAN
export interface DataDetailKec {
  id: number;
  name: string;
  city_id: number;
  city: {
    id: number;
    name: string;
  };
}

export interface DataKecamatan {
  current_page: number;
  total_data: number;
  total_page: number;
  limit: number;
  data: DataDetailKec[];
}

// KELURAHAN
export interface DataDetailKel {
  id: string;
  name: string;
  district_id: number;
  district: {
    id: string;
    name: string;
    district: {
      id: number;
      name: string;
    };
  };
}

export interface DataKelurahan {
  current_page: number;
  total_data: number;
  total_page: number;
  limit: number;
  data: DataDetailKec[];
}

// DATA BIDANG

export interface DataBidang {
  id: number;
  name: string;
}
