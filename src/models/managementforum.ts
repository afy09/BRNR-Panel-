export interface CategoryForum {
  id: number;
  name: string;
}

export interface SummaryForum {
  totalForum: number;
  forumAktif: number;
  forumNonAktif: number;
  menungguPersetujuan: number;
}
export interface ApproveTableForum {
  current_page: number;
  total_data: number;
  total_page: number;
  limit: number;
  data: ListApproveTableForum[];
}

export interface ListApproveTableForum {
  id_forum: number;
  nama_pengguna: string;
  judul_forum: string;
  kategori: string;
  tanggal_dibuat: string;
  status: string;
}

export interface DetailApproveForum {
  id_forum: number;
  nama_pengguna: string;
  judul_forum: string;
  image_url: string;
  kategori: string;
  tanggal_dibuat: string;
  status: string;
  jabatan: string;
  content: string;
  description: string;
}

export interface ListKomentarForum {
  komentar: {
    comment_id: number;
    content: string;
    createdAt: string;
    user: {
      id: number;
      name: string;
    };
  };
}

export interface KomentarForum {
  komentar: ListKomentarForum[];
  commentPagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
  };
}

export interface DataForum {
  id_forum: number;
  judul_forum: string;
  kategori: string;
  tanggal_dibuat: string;
  status: string;
}
[];

export interface DataForumDetail {
  total_data: number;
  current_page: string;
  limit: string;
  total_page: string;
  data: DataForum[];
}
