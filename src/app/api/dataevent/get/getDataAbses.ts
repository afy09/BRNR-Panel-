import axiosInstance from "@/libs/axiosInstance";
import { DataAbsensiEvent } from "@/models/DataEvent";

export const fetchAbsenEvent = async (id: number, query: { page?: string; limit?: string; search?: string }): Promise<DataAbsensiEvent> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  const response = await axiosInstance.get(`brnr/v-1/administrator/event/${id}/participants?${params.toString()}`);
  console.log(response.data);
  return response.data;
};
