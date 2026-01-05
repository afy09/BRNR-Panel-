import axiosInstance from "@/libs/axiosInstance";
import { DataPosisition } from "@/models/DataKepengurusan";

export const fetchDataPosisition = async (): Promise<DataPosisition[]> => {
  const response = await axiosInstance.get("/brnr/v-1/administrator/list-positions?nasional=false");
  console.log(response.data.data);
  return response.data.data;
};
