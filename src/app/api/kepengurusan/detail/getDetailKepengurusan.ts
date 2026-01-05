import axiosInstance from "@/libs/axiosInstance";
import { DetailKepengurusan } from "@/models/DataKepengurusan";

export const fetchDetailPenggurus = async (id: number): Promise<DetailKepengurusan[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/detail-kepengurusan/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
