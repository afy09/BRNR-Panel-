// ====== USER ADMIN ===== //

export interface ItemsDataListAkunAdmin {
  id: number;
  name: string;
  email: string;
  id_admin: string;
  profile: string;
  status: string;
  role_id: number;
  role: {
    id: number;
    name: string;
  };
}

export interface DataListAkunAdmin {
  pagination: {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    dataPerPage: number;
  };
  data: ItemsDataListAkunAdmin[];
}

// ====== ROLE ===== //

export interface DataListRole {
  id: number;
  name: string;
  createdAt: string;
}
