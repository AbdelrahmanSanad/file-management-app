import axios from "axios";
import axiosInstance from "../axios";

export async function refreshToken(): Promise<string> {
  try {
    const response = await axiosInstance.post(
      "/auth/refreshToken",
      {},
      { withCredentials: true }
    );
    if (response.status === 201 && response.data.accessToken) {
      return response.data.accessToken;
    }

    throw new Error("No access token returned");
  } catch (error) {
    throw new Error("Please login again");
  }
}
