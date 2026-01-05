import axiosInstance from "@/libs/axiosInstance";
import { StatusEvents } from "@/models/DataEvent";

export const fetchStatusEvents = async (): Promise<StatusEvents[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/list-status-event`);
  console.log(response.data.data);
  return response.data.data;
};
