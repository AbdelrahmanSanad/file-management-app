"use client";
import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import { inputProps } from "../interfaces/inputProps";
import { Input } from "@/components/ui/input";

const PasswordInput: React.FC<inputProps> = ({ error, ...res }) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  return (
    <div className=" relative h-[clamp(48px,4.6vh,88px)] w-[clamp(242px,26.7vw,672px)] md:w-[clamp(320px,26.7vw,672px)]">
      <Input
        type={showPassword ? "text" : "password"}
        {...res}
        className={` 
         ${
           error
             ? "focus:outline-none border-red-500"
             : "focus:outline-gray-600  border border-[#F5F5F5]"
         }
          w-full h-full text-gray-800 inline-block text-[18px]  rounded-[12px] p-2 `}
      />
      <button
        type="button"
        className="absolute right-[4%] top-[30%] cursor-pointer"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword && <Eye className=" " />}
        {!showPassword && <EyeOff className=" " />}
      </button>
    </div>
  );
};

export default PasswordInput;
