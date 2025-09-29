import { AxiosProgressEvent } from "axios";
import axiosInstance from "../axios";
interface UploadOptions {
  onUploadProgress?: (progressEvent: AxiosProgressEvent) => void;
}
export async function upload(files: File[], options?: UploadOptions) {
  const formData = new FormData();

  files.forEach((file) => formData.append("files", file));

  const response = await axiosInstance.post("/files/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: options?.onUploadProgress,
  });

  return response;
}

export async function getAllFiles(page: number) {
  const response = await axiosInstance.get(`/files`, { params: { page } });

  return response.data;
}
