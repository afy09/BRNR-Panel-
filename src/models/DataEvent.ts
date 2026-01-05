export interface StatusEvents {
  data: [];
}

export interface DataOutsideAnggota {
  id: number;
  name: string;
  membershipNumber: string;
}

export interface DataItemPenyelenggara {
  id: number;
  name: string;
  membershipNumber: string;
}

export interface DataPenyelenggara {
  totalCount: number;
  totalPages: number;
  users: DataItemPenyelenggara[];
}

export interface DataItemEvents {
  id: number;
  title: string;
  description: string;
  event_date: string;
  start_time: string;
  end_time: string;
  location_type: string;
  created_by_user: {
    id: number;
    name: string;
    email: string;
  };
  penyelenggara: {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
  };
  organizers: {
    id: number;
    event_id: number;
    role: string;
    user: {
      id: number;
      name: string;
      email: string;
    };
  }[];
}
export interface DataEvent {
  totalCount: number;
  totalPages: number;
  currentPage: number;
  events: DataItemEvents[];
}

export interface DetailEvents {
  id: number;
  title: string;
  description: string;
  event_date: string;
  start_time: string;
  end_time: string;
  location_type: string;
  location_url: string;
  created_by_admin: number;
  location_detail: {
    address: string;
    latitude: string;
    longitude: string;
  };
  max_participants: number;
  penyelenggara: {
    id: number;
    name: string;
  };
  organizers: {
    user_id: number;
    role: string;
    user: {
      id: number;
      name: string;
    }[];
  };
}

// -------- DAFTAR LIST PENGGUNA EVENTS ---------------

export interface ListPenggunaEvent {
  user: {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
  };
  event: {
    id: number;
    title: string;
  };
  status: string;
  created_at: string;
}

export interface DataPenggunaEvent {
  data: ListPenggunaEvent[];
  page: number;
  total: number;
  limit: number;
}

// -------- DAFTAR LIST ABSENSI PER EVENTS ---------------

export interface ListDataAbsensiEvent {
  id: number;
  event_id: number;
  user_id: number;
  status: string;
  created_at: string;
  user: {
    name: string;
    username: string;
    email: string;
    phone: string;
  };
}

export interface DataAbsensiEvent {
  data: ListDataAbsensiEvent[];
  page: number;
  total: number;
  limit: string;
}

// -------- SUMMARY EVENTS ---------------

export interface SummaryEvent {
  event_creation: {
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
  total_events: number;
}

// -------- DAFTAR ABSEN SUMMARY EVENTS ---------------

export interface SummaryDaftarEvent {
  event_registrants: {
    total_registrants: number;
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
}
