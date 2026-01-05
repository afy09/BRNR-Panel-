import axiosInstance from "@/libs/axiosInstance";
import { SummaryDaftarEvent } from "@/models/DataEvent";
export const fetchSummaryPendaftarEvents = async (): Promise<SummaryDaftarEvent> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/events/registrant/summary`);
  console.log(response.data.data);
  return response.data.data;
};
