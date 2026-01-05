import axiosInstance from "@/libs/axiosInstance";
import { ApproveTableForum } from "@/models/managementforum";
export const fetchApproveForum = async (query: { page?: string; limit?: string; search?: string }): Promise<ApproveTableForum> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/management-forum/forum-pending?${params.toString()}`);
  console.log(response.data);
  return response.data;
};
