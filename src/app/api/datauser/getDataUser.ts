import axiosInstance from "@/libs/axiosInstance";
import { DataUser } from "@/models/DataUser";

export const fetchDataUser = async (): Promise<DataUser[]> => {
  const response = await axiosInstance.get("/entreprise/data-entreprise");
  console.log(response.data.datas);
  return response.data.datas;
};
