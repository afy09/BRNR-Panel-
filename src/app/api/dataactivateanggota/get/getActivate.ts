import axiosInstance from "@/libs/axiosInstance";
import { DataActivateAnggota } from "@/models/DataActivateAnggota";

export const fetchActivateAnggota = async (): Promise<DataActivateAnggota[]> => {
  const response = await axiosInstance.get("/brnr/v-1/administrator/list-aktivasi-anggota");
  console.log(response.data);
  return response.data;
};
