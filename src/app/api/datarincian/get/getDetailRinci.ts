import axiosInstance from "@/libs/axiosInstance";
import { DetailRinci } from "@/models/DataRincian";

export const fetchDetailRinci = async (id: string, query: { page?: string; limit?: string; search?: string }): Promise<DetailRinci> => {
  const params = new URLSearchParams();
  if (query.page) params.append("commentPage", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  const response = await axiosInstance.get(`/brnr/v-1/administrator/detail/rincian-pembagian/${id}?${params.toString()}`);
  console.log(response.data);
  return response.data;
};
