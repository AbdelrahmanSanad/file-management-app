"use client";
import { getAllFiles } from "@/app/lib/services/fileservices";
import React, { useEffect, useState } from "react";
import { DataTable } from "./overviewTable";
import { fileColumns, FileType } from "../utils/overViewColumns";

const OverViewWrapping = () => {
  const [files, setFiles] = useState<FileType[] | null>(null);
  const [columns, setColumns] = useState<string[]>([]);
  const [page, setPage] = useState<number>(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    async function getFiles() {
      const response = await getAllFiles(page);
      console.log(response);
      setFiles(response.data);
      setTotal(response.totalPages);
    }
    getFiles();
  }, [page]);

  useEffect(() => {
    if (files && files.length > 0) {
      setColumns(Object.keys(files[0]));
    }
  }, [files]);

  return (
    <div className="overflow-hidden w-full h-full rounded-md border">
      {columns.length > 0 && files && files?.length > 0 && (
        <DataTable
          columns={fileColumns}
          data={files}
          key={""}
          setPage={setPage}
          total={total}
        />
      )}
    </div>
  );
};

export default OverViewWrapping;
