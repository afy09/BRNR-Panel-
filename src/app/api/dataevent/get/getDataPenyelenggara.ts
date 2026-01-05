import axiosInstance from "@/libs/axiosInstance";
import { DataItemPenyelenggara } from "@/models/DataEvent";

export const fetchDataPenyelenggara = async (query: { searchPenyelenggara?: string; userId?: number }): Promise<DataItemPenyelenggara[]> => {
  const params = new URLSearchParams();
  const paramsUserID = new URLSearchParams();

  if (query.searchPenyelenggara) params.append("searchPenyelenggara", query.searchPenyelenggara);
  if (query.userId) paramsUserID.append("userId", query.userId.toString());

  // Use the updated URL with the dynamic periode_id
  const response = await axiosInstance.get(`/brnr/v-1/administrator/search-penyelenggara-panel?${paramsUserID}&${params}`);
  console.log("API Response:", response.data.data.users);
  return response.data.data.users;
};
