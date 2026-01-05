import axiosInstance from "@/libs/axiosInstance";
import { DataTransaksiPpobTelepon } from "@/models/DataPpob";

export const fetchPpobTelepon = async (query: { page?: number; limit?: number; search?: string }): Promise<DataTransaksiPpobTelepon> => {
  const params = new URLSearchParams();

  if (query.page) params.append("page", query.page.toString());
  if (query.limit) params.append("limit", query.limit.toString());
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/ppob/transaksi-ppob?type=telepon&${params.toString()}`);
  console.log(response.data);
  return response.data;
};
