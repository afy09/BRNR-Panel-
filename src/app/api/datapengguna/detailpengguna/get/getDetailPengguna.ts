import axiosInstance from "@/libs/axiosInstance";
import { DataPengguna } from "@/models/DetailPengguna";

export const fetchDetailPengguna = async (id: number): Promise<DataPengguna[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/user-manajement/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
