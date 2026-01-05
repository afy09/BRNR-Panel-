import axiosInstance from "@/libs/axiosInstance";
import { DataRegional } from "@/models/DataKepengurusan";

export const fetchDataReginonal = async (): Promise<DataRegional[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/list-regional`);
  console.log("API Response:", response.data.data);
  return response.data.data;
};
