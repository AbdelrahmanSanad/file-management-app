import React from "react";
import FileUploader from "./components/dargAndDropZone";
import { getAllFiles } from "../lib/services/fileservices";

const Page = () => {
  return (
    <div className="flex flex-col justify-center items-center w-full h-screen  border">
      <FileUploader />
    </div>
  );
};

export default Page;
