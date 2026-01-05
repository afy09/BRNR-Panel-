import axiosInstance from "@/libs/axiosInstance";
import { DataSeacrhNasional } from "@/models/DataKepengurusan";

export const fetchDataSeacrhNasional = async (query: { search?: string }): Promise<DataSeacrhNasional[]> => {
  const params = new URLSearchParams();
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/search-user-kepengurusan?${params.toString()}`);
  console.log(response.data.users);
  return response.data.users;
};
