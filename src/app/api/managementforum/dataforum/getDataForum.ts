import axiosInstance from "@/libs/axiosInstance";
import { DataForumDetail } from "@/models/managementforum";

export const fetchDataForum = async (query: { page?: string; limit?: string; search?: string; categoryId?: number }): Promise<DataForumDetail> => {
  const params = new URLSearchParams();

  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  const categoryId = query.categoryId;
  const response = await axiosInstance.get(`/brnr/v-1/administrator/management-forum/forum-active?${params.toString()}`, {
    params: {
      kategori: categoryId,
    },
  });
  console.log(response.data);
  return response.data;
};
