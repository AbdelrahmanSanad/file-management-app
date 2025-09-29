import { ReactNode } from "react";

export interface formikFieldsprops {
  label: string;
  type?: string;
  placeholder: string;
  name: string;
  id: string;
  className?: string;
  children?: ReactNode;
}
