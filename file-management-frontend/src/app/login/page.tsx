import React from "react";
import LoginForm from "./components/loginForm";

const Page = () => {
  return (
    <div className="min-h-screen flex flex-col gap-6 items-center justify-center">
      <h1 className="mb-7 text-white">Welcome Back ! </h1>
      <LoginForm />
    </div>
  );
};

export default Page;
