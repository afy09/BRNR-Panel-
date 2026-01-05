import axiosInstance from "@/libs/axiosInstance";
import { DataBidang } from "@/models/DataKepengurusan";

export const fetchDataBidang = async (): Promise<DataBidang[]> => {
  const response = await axiosInstance.get("/brnr/v-1/administrator/bidang-kepengurusan");
  console.log(response.data.data);
  return response.data.data;
};
