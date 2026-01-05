import axiosInstance from "@/libs/axiosInstance";
import { SummaryForum } from "@/models/managementforum";

export const fetchSummaryForum = async (): Promise<SummaryForum> => {
  const response = await axiosInstance.get("/brnr/v-1/administrator/management-forum/summary");
  console.log(response.data.data);
  return response.data.data;
};
