import axiosInstance from "@/libs/axiosInstance";
import { DataVideo } from "@/models/DataVideo";

export const fetchDataVideo = async (query: { page?: string; limit?: string; search?: string }): Promise<DataVideo> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/video?${params.toString()}`);
  console.log(response.data);
  return response.data;
};
