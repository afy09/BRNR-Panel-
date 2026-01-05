import axiosInstance from "@/libs/axiosInstance";
import { SummaryBeranda } from "@/models/DataBeranda";
export const fetchSummaryBeranda = async (): Promise<SummaryBeranda> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/beranda/summary`);
  console.log(response.data.data);
  return response.data.data;
};
