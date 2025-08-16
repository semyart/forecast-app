import type { ApiData } from "@/types/forecast";
import apiClient from "./index";

export const fetchForecast = async (): Promise<ApiData> => {
  const response = await apiClient.get("/b/99GVS");
  return response.data;
};
