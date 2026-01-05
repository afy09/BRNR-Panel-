import axiosInstance from "@/libs/axiosInstance";
import { DataDetailProduk } from "@/models/DataMerchandise";

export const fetchDetailMerchandise = async (id: number): Promise<DataDetailProduk> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/merchandise/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
