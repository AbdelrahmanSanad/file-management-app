import { getAllFiles } from "@/app/lib/services/fileservices";
import React from "react";
import OverViewWrapping from "./components/overViewWrapping";

const Page = () => {
  return (
    <div className="h-screen ">
      <OverViewWrapping />
    </div>
  );
};

export default Page;
