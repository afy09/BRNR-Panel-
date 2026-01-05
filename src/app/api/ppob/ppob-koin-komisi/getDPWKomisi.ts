import axiosInstance from "@/libs/axiosInstance";
import { DataKoinKomisiDPP } from "@/models/DataPpob";

export const fetchDPWKomisi = async (query: { page?: number; limit?: number; search?: string }): Promise<DataKoinKomisiDPP[]> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page.toString());
  if (query.limit) params.append("limit", query.limit.toString());
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/detail/rincian-pembagian/DPW?${params.toString()}`);
  console.log(response.data.data);
  return response.data.data;
};
