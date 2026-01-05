import axiosInstance from "@/libs/axiosInstance";
import { DataSeacrhNoAnggota } from "@/models/DataKepengurusan";

export const fetchDataSearchAnggota = async (query: { searchKepengurusan?: string }): Promise<DataSeacrhNoAnggota> => {
  const params = new URLSearchParams();

  if (query.searchKepengurusan) params.append("searchKepengurusan", query.searchKepengurusan);

  // Use the updated URL with the dynamic periode_id
  const response = await axiosInstance.get(`/brnr/v-1/administrator/search-user-outside-kepengurusan?${params}`);
  console.log("API Response:", response.data.users);
  return response.data.users;
};
