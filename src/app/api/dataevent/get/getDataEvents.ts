import axiosInstance from "@/libs/axiosInstance";
import { DataEvent } from "@/models/DataEvent";

export const fetchDataBuatEvents = async (query: { page?: string; limit?: string; search?: string; isAdminKepengurusan?: string }): Promise<DataEvent> => {
  const params = new URLSearchParams();
  const paramsIsAdmin = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);

  if (query.isAdminKepengurusan !== undefined) {
    paramsIsAdmin.append("isAdminKepengurusan", query.isAdminKepengurusan.toString());
  }

  const response = await axiosInstance.get(`/brnr/v-1/administrator/list-events?${params.toString()}&${paramsIsAdmin.toString()}`);
  console.log(response.data.data);
  return response.data.data;
};
