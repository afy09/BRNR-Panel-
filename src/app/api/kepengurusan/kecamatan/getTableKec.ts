import axiosInstance from "@/libs/axiosInstance";
import { DataKepengurusan } from "@/models/DataKepengurusan";

export const fetchDataKepengurusanKecamatan = async (query: { page?: string; limit?: string; search?: string; periode_id?: number; district_id?: number }): Promise<DataKepengurusan> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  if (query.periode_id) params.append("periode_id", query.periode_id.toString());

  const paramsKecamatan = new URLSearchParams();
  if (query.district_id) paramsKecamatan.append("district_id", query.district_id.toString());

  // Use the updated URL with the dynamic periode_id
  const response = await axiosInstance.get(`/brnr/v-1/administrator/list-kepengurusan?tingkat_kepengurusan_id=5&${paramsKecamatan}&${params}`);
  console.log("API Response:", response.data);
  return response.data;
};
