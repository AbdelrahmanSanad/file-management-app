"use client";
import { useState } from "react";
import { useDropzone } from "react-dropzone";

import { upload } from "@/app/lib/services/fileservices";
export default function FileUploader() {
  const [progress, setProgress] = useState<number>(0);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<boolean>(false);

  const onDrop = async (acceptedFiles: File[]) => {
    try {
      const response = await upload(acceptedFiles, {
        onUploadProgress: (event) => {
          if (event.total) {
            setProgress(Math.round((event.loaded! * 100) / event.total));
          }
        },
      });
      if (response.status === 201) {
        setProgress(0);
        setSuccess(true);
      }
    } catch (error) {
      setError("Error occurred while uploading file, please try again later");
    } finally {
      setTimeout(() => {
        setSuccess(false);
        setError("");
      }, 3000);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (
    <>
      <div
        {...getRootProps()}
        className="border-dashed border-2 w-96 h-80 p-6 flex flex-col justify-center items-center text-center rounded-lg cursor-pointer"
      >
        <input {...getInputProps()} disabled={progress > 0} />
        <p className="text-white w-full">
          Drag & drop a file here, or click to select
        </p>
        {progress > 0 && (
          <div className="mt-4 w-full bg-gray-200 rounded-full">
            <div
              className="bg-blue-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
              style={{ width: `${progress}%` }}
            >
              {progress}%
            </div>
          </div>
        )}
      </div>
      {success && (
        <div className="text-green-500 my-6 text-center">
          File uploaded Successfully
        </div>
      )}
      {error && <div className="text-red-500 my-6 text-center">{error}</div>}
    </>
  );
}
