import React from "react";

import SignupForm from "./components/signupForm";

const Page = () => {
  return (
    <div className="min-h-screen flex flex-col gap-6 items-center justify-center">
      <h1 className="mb-7 text-background">Signup to join our platform</h1>
      <SignupForm />
    </div>
  );
};

export default Page;
