import axiosInstance from "@/libs/axiosInstance";
import { KomentarForum } from "@/models/managementforum";

export const fetchKomenForum = async (id: number, query: { commentPage?: string; limit?: string; search?: string }): Promise<KomentarForum> => {
  const params = new URLSearchParams();
  if (query.commentPage) params.append("commentPage", query.commentPage);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  const response = await axiosInstance.get(`/brnr/v-1/administrator/management-forum/detail/${id}?${params.toString()}`);
  console.log(response.data.data);
  return response.data.data;
};
