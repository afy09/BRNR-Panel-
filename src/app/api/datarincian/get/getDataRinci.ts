import axiosInstance from "@/libs/axiosInstance";
import { Datarincian } from "@/models/DataRincian";

export const fetchDataRincian = async (): Promise<Datarincian[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/get-rincian-ppob
  `);
  console.log(response.data.data);
  return response.data.data;
};
