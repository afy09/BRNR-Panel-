export interface DataListVideo {
  id: number;
  title: string;
  description: string;
  status: string;
  createdAt: string;
  location: {
    city: string;
    district: string;
  };
  user: {
    name: string;
  };
}
[];

export interface DataVideo {
  pagination: {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
  data: DataListVideo[];
}

export interface DataDetailVideo {
  id: number;
  title: string;
  description: string;
  video_url: string;
  user_id: number;
  location_id: number;
  createdAt: string;
  updatedAt: string;
  thumbnail_url: string;
  view_count: number;
  share_count: number;
  is_live: boolean;
  status: string;
  user: {
    id: string;
    name: string;
  };

  _count: {
    comments_video: number;
    likes: number;
  };

  comments_video: {
    id: number;
    content: string;
    createdAt: string;
    status: string;
    user: {
      id: number;
      name: string;
    };
    replies: {
      id: number;
      content: string;
      user: {
        id: number;
        name: string;
      };
    }[];
  }[];

  commentPagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
  };
}

export interface SummaryVideo {
  total_video: number;
  video_creation: {
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
  suspended_videos: {
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
}

// ====================================== //
// ========= DATA VIDEO LIVE ============//
// ====================================== //

export interface DataLiveStraeam {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  status: string;
  location: string;
  total_view: number;
  user: {
    name: string;
  };
}

export interface DataListLive {
  data: DataLiveStraeam[];
  pagination: {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

export interface SummaryLiveStream {
  live_videos: {
    total_video: number;
    today_count: number;
    yesterday_count: number;
    percentage: string;
    status: string;
  };
}

export interface DetailLiveVideo {
  id: number;
  title: string;
  video_url: string;
  user_id: string;
  description: string;
  createdAt: string;
  status: string;
  view_count: number;
  share_count: number;
  is_live: boolean;
  location: string;
  user: {
    name: string;
  };
}

// ====================================== //
// ========= DATA KOIN ==================//
// ===================================== //

export interface DataListKoin {
  id: number;
  name: string;
  amount: number;
  price: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface DataKoin {
  data: DataListKoin[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    itemsPerPage: number;
  };
}

// ====================================== //
// ========= DATA GIFT ==================//
// ===================================== //

export interface DataListKoin {
  id: number;
  name: string;
  amount: number;
  price: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface DataKoin {
  data: DataListKoin[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    itemsPerPage: number;
  };
}
