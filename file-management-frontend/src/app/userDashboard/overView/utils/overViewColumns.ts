import { ColumnDef } from "@tanstack/react-table";

export const fileColumns: ColumnDef<FileType>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "filename",
    header: "File Name",
  },
  {
    accessorKey: "fileType",
    header: "File Type",
  },
  {
    accessorKey: "size",
    header: "Size (bytes)",
    cell: ({ row }) => row.original.size.toLocaleString(), // تنسيق للرقم
  },
  {
    accessorKey: "status",
    header: "Status",
  },
];

export type FileType = {
  id: number;
  filename: string;
  fileType: string;
  size: number;
  status: "failed" | "success" | "pending";
};
