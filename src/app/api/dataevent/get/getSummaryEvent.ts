import axiosInstance from "@/libs/axiosInstance";
import { SummaryEvent } from "@/models/DataEvent";
export const fetchSummaryEvents = async (): Promise<SummaryEvent> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/events/summary`);
  console.log(response.data.data);
  return response.data.data;
};
