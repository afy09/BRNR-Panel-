import axiosInstance from "@/libs/axiosInstance";
import { DataDetailKab } from "@/models/DataKepengurusan";

export const fetchDataListKab = async (query: { searchCities?: string }): Promise<DataDetailKab[]> => {
  const params = new URLSearchParams();
  if (query.searchCities) params.append("searchCities", query.searchCities);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/cities?${params}`);
  console.log(response.data.data);
  return response.data.data;
};
