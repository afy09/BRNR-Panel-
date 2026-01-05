import axiosInstance from "@/libs/axiosInstance";
import { DataMaintenance } from "@/models/DataMaintenance";

export const fetchDataMaintenance = async (query: { page?: string; limit?: string; search?: string }): Promise<DataMaintenance> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/get-maintenance?${params.toString()}`);
  console.log(response.data);
  return response.data;
};
