import axiosInstance from "@/libs/axiosInstance";
import { DataListKoin } from "@/models/DataVideo";

export const fetchDetailKoinVideo = async (id: number): Promise<DataListKoin> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/coin/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
