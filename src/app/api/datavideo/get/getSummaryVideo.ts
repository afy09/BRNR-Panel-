import axiosInstance from "@/libs/axiosInstance";
import { SummaryVideo } from "@/models/DataVideo";
export const fetchSummaryVideo = async (): Promise<SummaryVideo> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/video/history/summary`);
  console.log(response.data.data);
  return response.data.data;
};
