export interface ListMaintenance {
  id: number;
  judul_maintenance: string;
  startTime: string;
  endTime: string;
  description: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface DataMaintenance {
  current_page: number;
  total_page: number;
  total_data: number;
  maintenance: ListMaintenance[];
}
