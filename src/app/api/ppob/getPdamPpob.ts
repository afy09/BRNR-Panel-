import axiosInstance from "@/libs/axiosInstance";
import { DataTransaksiPpobPdam } from "@/models/DataPpob";

export const fetchPpobPaketPdam = async (query: { page?: number; limit?: number; search?: string }): Promise<DataTransaksiPpobPdam> => {
  const params = new URLSearchParams();

  if (query.page) params.append("page", query.page.toString());
  if (query.limit) params.append("limit", query.limit.toString());
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/ppob/transaksi-ppob?type=pdam&${params.toString()}`);
  console.log(response.data);
  return response.data;
};
