import axiosInstance from "@/libs/axiosInstance";
import { DataSidebar } from "@/models/Sidebar";

export const fetchDataSidebar = async (): Promise<DataSidebar[]> => {
  try {
    const response = await axiosInstance.get(`/brnr/v-1/administrator/menu?limit=30`);
    return response.data.data;
  } catch (error: any) {
    console.error("Error fetching sidebar data:", error);

    if (error.response?.status === 401) {
      throw new Error("unauthorized");
    }

    throw new Error("fetch-sidebar-failed");
  }
};
