import axiosInstance from "@/libs/axiosInstance";
import { DetailEvents } from "@/models/DataEvent";

export const fetchDetailEvents = async (id: number): Promise<DetailEvents> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/detail-events/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
