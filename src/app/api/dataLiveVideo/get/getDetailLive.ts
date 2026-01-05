import axiosInstance from "@/libs/axiosInstance";
import { DetailLiveVideo } from "@/models/DataVideo";

export const fetchDetailLive = async (id: number): Promise<DetailLiveVideo> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/video-live/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
