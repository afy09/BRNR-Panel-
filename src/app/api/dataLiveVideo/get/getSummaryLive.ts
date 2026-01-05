import axiosInstance from "@/libs/axiosInstance";
import { SummaryLiveStream } from "@/models/DataVideo";
export const fetchSummaryLiveStream = async (): Promise<SummaryLiveStream> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/video/live/summary`);
  console.log(response.data.data);
  return response.data.data;
};
