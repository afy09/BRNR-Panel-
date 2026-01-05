import axiosInstance from "@/libs/axiosInstance";
import { DataDetailVideo } from "@/models/DataVideo";

export const fetchDetailVideo = async (id: number): Promise<DataDetailVideo> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/video/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
