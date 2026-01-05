export interface DataPengguna {
  id: number;
  name: string;
  username: string;
  phone: boolean;
  email: string;
  nama_profile: string;
  createdAt: Date;
  full_address: string;
  profile_url: string;
  number_of_children: number;
  religion: {
    religion_name: string;
  };
  marital_status: {
    status_name: string;
  };
  position: {
    position_name: string;
  };

  user_status: {
    id: number;
    status_name: string;
  };
  ktp: {
    ktp_image: string;
    no_ktp: string;
  };

  referredBy: {
    id: number;
    name: string;
    membership_number: string;
    position: string;
  };
  membership_card: {
    membership_number: string;
    barcode: string;
    nama: string;
    position: {
      position_name: string;
    };
  };
}
