import axiosInstance from "@/libs/axiosInstance";
import { DataPwRincian } from "@/models/DataRincian";

export const fetchDataPwRincian = async (): Promise<DataPwRincian[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/get-data`);
  console.log(response.data.data);
  return response.data.data;
};
