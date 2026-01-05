import axiosInstance from "@/libs/axiosInstance";
import { DataHakAkses } from "@/models/DataHakAkses";

export const fetchHakAkses = async (): Promise<DataHakAkses[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/get-HakAksesByRole?limit=100`);
  console.log("API Hak Ases:", response.data.data);
  return response.data.data;
};
