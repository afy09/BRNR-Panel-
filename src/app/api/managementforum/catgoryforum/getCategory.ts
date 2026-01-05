import axiosInstance from "@/libs/axiosInstance";
import { CategoryForum } from "@/models/managementforum";

export const fetchCategoryForum = async (): Promise<CategoryForum[]> => {
  const response = await axiosInstance.get("/brnr/v-1/administrator/category/list");
  console.log(response.data.data);
  return response.data.data;
};
