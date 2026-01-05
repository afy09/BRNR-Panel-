import axiosInstance from "@/libs/axiosInstance";
import { DataBank } from "@/models/bank";

export const fetchDataBank = async (): Promise<DataBank[]> => {
  const response = await axiosInstance.get("/entreprise/data/bank");
  console.log(response.data.datas);
  return response.data.datas;
};
