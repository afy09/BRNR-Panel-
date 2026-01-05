import axiosInstance from "@/libs/axiosInstance";
import { DataDetailVideo } from "@/models/DataVideo";

export const fetchKomenVideo = async (id: number, query: { page?: string; limit?: string; search?: string }): Promise<DataDetailVideo> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  const response = await axiosInstance.get(`/brnr/v-1/administrator/video/${id}?${params.toString()}`);
  console.log(response.data.data);
  return response.data.data;
};
