import axiosInstance from "@/libs/axiosInstance";
import { DataDetailKec } from "@/models/DataKepengurusan";

export const fetchDataListKec = async (query: { searchDistricts?: string }): Promise<DataDetailKec[]> => {
  const params = new URLSearchParams();
  if (query.searchDistricts) params.append("searchDistricts", query.searchDistricts);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/districts?${params}`);
  console.log(response.data.data);
  return response.data.data;
};
