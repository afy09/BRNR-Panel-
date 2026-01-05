import axiosInstance from "@/libs/axiosInstance";
import { DataTotalPengguna } from "@/models/DataStatsPengguna";

export const fetchStatsPengguna = async (): Promise<DataTotalPengguna> => {
  const response = await axiosInstance.get("/brnr/v-1/administrator/total-user");
  console.log(response.data);
  return response.data;
};
