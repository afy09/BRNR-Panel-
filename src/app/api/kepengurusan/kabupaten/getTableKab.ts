import axiosInstance from "@/libs/axiosInstance";
import { DataKepengurusan } from "@/models/DataKepengurusan";

export const fetchDataKepengurusanKabupaten = async (query: { page?: string; limit?: string; search?: string; periode_id?: number; city_id?: number }): Promise<DataKepengurusan> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  if (query.periode_id) params.append("periode_id", query.periode_id.toString());

  const paramsKabupaten = new URLSearchParams();
  if (query.city_id) paramsKabupaten.append("city_id", query.city_id.toString());

  // Use the updated URL with the dynamic periode_id
  const response = await axiosInstance.get(`/brnr/v-1/administrator/list-kepengurusan?tingkat_kepengurusan_id=4&${paramsKabupaten}&${params}`);
  console.log("API Response:", response.data);
  return response.data;
};
