import axiosInstance from "@/libs/axiosInstance";
import { DataProvinsi } from "@/models/DataKepengurusan";

export const fetchDataProvinsi = async (): Promise<DataProvinsi[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/provinces?limit=38`);
  console.log("API Response:", response.data.data);
  return response.data.data;
};
