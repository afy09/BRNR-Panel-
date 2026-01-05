export interface Religion {
  id: number;
  religion_name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Anggota {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  birth_day: string;
  number_of_children: number;
  religion_id: number;
  religion: Religion;
  createdAt: string;
}

export interface AnggotaResponse {
  current_page: number;
  total_page: number;
  total_data: number;
  data: Anggota[];
}
