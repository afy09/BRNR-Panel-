export interface Datarincian {
  to: string;
  totalAmount: number;
  percentage: number;
}

export interface DataPwRincian {
  id: string;
  password: string;
  kompirmasiPassword: string;
  createdAt: string;
  updatedAt: string;
}

//DATA DETAIL RINCIAN
export interface ListDetailRinci {
  areaId: number;
  areaName: string;
  amountTotal: number;
}

export interface DetailRinci {
  data: ListDetailRinci[];
  commentPagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
}

//DATA DETAIL TRANSAKSI RINCIAN
export interface ListDetailTransaksiRinci {
  to: string;
  areaId: number;
  areaName: string;
  amountTotal: number;
  items: {
    amount: number;
    transaksi: {
      ppob_type: {
        id: number;
        name: string;
      };
    };
  };
}

export interface DetailTransaksiRinci {
  data: ListDetailTransaksiRinci[];
  commentPagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
}
