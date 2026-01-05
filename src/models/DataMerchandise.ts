export interface DataItemProduk {
  id: number;
  status: string;
  information: {
    name: string;
    price: number;
    discount: number;
    stock: number;
    description: string;
    category: {
      id: number;
      name: string;
    };
    media: {
      image_url: string;
      video_url: string;
    }[];
    variants: {
      colors: string[];
      sizes: string[];
    };
  };
}
export interface DataMerchandise {
  pagination: {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    dataPerPage: number;
  };
  items: DataItemProduk[];
}

export interface DataDetailProduk {
  id: number;
  status: string;
  information: {
    name: string;
    price: number;
    discount: number;
    stock: number;
    description: string;
    category: {
      id: number;
      name: string;
    };
  };
  media: {
    image_url: string;
    video_url: string;
  }[];
  variants: {
    colors: string[];
    sizes: string[];
  };
}
