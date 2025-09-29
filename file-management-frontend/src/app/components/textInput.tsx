import React from "react";
import { inputProps } from "../interfaces/inputProps";

const TextInput: React.FC<inputProps> = ({ error, className, ...res }) => {
  return (
    <input
      {...res}
      className={` ${className} text-gray-800 inline-block h-[clamp(48px,4.6vh,88px)] w-[clamp(242px,26.7vw,672px)] md:w-[clamp(320px,26.7vw,672px)] text-[18px] border border-[#F5F5F5] bg-[#F5F5F5] rounded-[12px] p-2
         ${
           error
             ? "focus:outline-none border-red-500"
             : "focus:outline-gray-600"
         } `}
    />
  );
};

export default TextInput;
