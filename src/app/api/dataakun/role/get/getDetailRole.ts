import axiosInstance from "@/libs/axiosInstance";
import { DataListRole } from "@/models/DataAkun";

export const fetchDetailListRole = async (id: number): Promise<DataListRole> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/role/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
