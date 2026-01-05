import axiosInstance from "@/libs/axiosInstance";
import { DetailChat } from "@/models/DataChat";

export const fetchDetailChat = async (id: number, query: { page?: string; limit?: string; search?: string }): Promise<DetailChat> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  const response = await axiosInstance.get(`/brnr/v-1/administrator/chat/${id}?${params.toString()}`);
  console.log(response.data.data);
  return response.data.data;
};
