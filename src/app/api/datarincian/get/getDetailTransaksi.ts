import axiosInstance from "@/libs/axiosInstance";
import { DetailTransaksiRinci } from "@/models/DataRincian";

export const fetchDetailTransaksiRinci = async (id: string, query: { page?: string; limit?: string; search?: string; areaId: string }): Promise<DetailTransaksiRinci> => {
  const params = new URLSearchParams();
  if (query.page) params.append("commentPage", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);

  const paramsAreaId = new URLSearchParams();
  if (query.areaId) paramsAreaId.append("areaId", query.areaId.toString());

  const response = await axiosInstance.get(`/brnr/v-1/administrator/detail-transaksi-pembagian/${id}?${params.toString()}&${paramsAreaId.toString()}`);
  console.log(response.data);
  return response.data;
};
