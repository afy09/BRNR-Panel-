import axiosInstance from "@/libs/axiosInstance";
import { SummaryPpob } from "@/models/DataPpob";

export const fetchSummaryPpob = async (): Promise<SummaryPpob> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/ppob/summary`);
  console.log(response.data);
  return response.data;
};
