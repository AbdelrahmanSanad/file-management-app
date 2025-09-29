"use client";
import React from "react";
import { Input } from "@/components/ui/input";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
interface RHFInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
}
const FormInput: React.FC<RHFInputProps> = ({
  label,
  registration,
  error,
  ...props
}) => {
  return (
    <div className="flex flex-col w-fit ">
      <label className="text-background" htmlFor={props.id || props.name}>
        {" "}
        {label}
      </label>
      <Input
        className={` text-white ${
          error
            ? " border border-red-500  shadow shadow-red-500 outline outline-red-500"
            : ""
        } w-96 h-12`}
        {...registration}
        {...props}
        key={"26515s6dsdg"}
      />
      {error && <div className="error text-red-500">{error.message}</div>}
    </div>
  );
};

export default FormInput;
