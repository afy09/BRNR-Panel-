import axiosInstance from "@/libs/axiosInstance";
import { MenuItems } from "@/models/Sidebar";

export const fetchRoleSidebar = async (query: { page?: string; limit?: string }): Promise<MenuItems[]> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  const response = await axiosInstance.get(`/brnr/v-1/administrator/menu-toggle?${params}&limit=30`);
  console.log("API Response:", response.data.menuItems);
  return response.data.data.menuItems;
};
