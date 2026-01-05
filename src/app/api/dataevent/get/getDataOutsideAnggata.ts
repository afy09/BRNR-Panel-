import axiosInstance from "@/libs/axiosInstance";
import { DataOutsideAnggota } from "@/models/DataEvent";

export const fetchDataPanitia = async (query: { searchPanitia?: string; userId?: number }): Promise<DataOutsideAnggota[]> => {
  const params = new URLSearchParams();
  const paramsUserID = new URLSearchParams();

  if (query.searchPanitia) params.append("searchPanitia", query.searchPanitia);
  if (query.userId) paramsUserID.append("userId", query.userId.toString());

  // Use the updated URL with the dynamic periode_id
  const response = await axiosInstance.get(`/brnr/v-1/administrator/search-panitia-panel?${paramsUserID}&${params}`);
  console.log("API Response:", response.data.data.users);
  return response.data.data.users;
};
