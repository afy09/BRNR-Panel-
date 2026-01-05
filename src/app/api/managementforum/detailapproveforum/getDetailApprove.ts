import axiosInstance from "@/libs/axiosInstance";
import { DetailApproveForum } from "@/models/managementforum";

export const fetchDetailApproveForum = async (id: number): Promise<DetailApproveForum[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/management-forum/detail/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
