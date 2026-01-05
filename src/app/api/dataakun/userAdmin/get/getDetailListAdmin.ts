import axiosInstance from "@/libs/axiosInstance";
import { ItemsDataListAkunAdmin } from "@/models/DataAkun";

export const fetchDetailListAkunAdmin = async (id: number): Promise<ItemsDataListAkunAdmin> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/admin/${id}`);
  console.log(response.data.data);
  return response.data.data;
};
