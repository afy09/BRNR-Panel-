import axiosInstance from "@/libs/axiosInstance";
import { DataMedia } from "@/models/DataMedia";

export const fetchDataImage = async (query: { page?: string; limit?: string }): Promise<DataMedia> => {
  const params = new URLSearchParams();
  const response = await axiosInstance.get(`/brnr/v-1/administrator/unggah-media?${params.toString()}`);
  console.log(response.data.data.unggah_media);
  return response.data.data.unggah_media;
};
