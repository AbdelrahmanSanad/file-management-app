"use client";
import React from "react";
import { authInitialVAlues } from "../initialValues";
import { useSignup } from "@/app/lib/hooks/useSignup";
import { useRouter } from "next/navigation";
import { SignupFormData, signupSchema } from "../validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import FormInput from "@/app/components/formHooInputs/formInput";

const SignupForm = () => {
  const router = useRouter();
  const {
    mutate: signup,
    isPending,
    isError,
    error,
    isSuccess,
    data,
  } = useSignup();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: "all",
    reValidateMode: "onBlur",
  });
  function submit(values: typeof authInitialVAlues) {
    signup({ email: values.email, password: values.password });

    if (isSuccess) setTimeout(() => router.push("/login"), 2000);
  }
  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-10">
      <FormInput
        name="email"
        label="Email"
        type="text"
        id="email"
        placeholder="Enter your email"
        registration={register("email")}
        error={errors.email}
      />
      <FormInput
        id="password"
        name="password"
        label="Password"
        type="password"
        registration={register("password")}
        placeholder="Enter your password"
      />
      <FormInput
        id="confirmPassword"
        name="confirmPassword"
        type="password"
        label="Confirm Password"
        registration={register("confirmPassword")}
        placeholder="Confirm your Password"
      />
      <button
        className="block bg-white text-black rounded-2xl text-center px-10 py-3 text-lg font-semibold hover:bg-transparent border border-white cursor-pointer hover:text-white "
        type="submit"
      >
        {" "}
        {isPending ? "loading..." : "Join us"}
      </button>
      {isSuccess && (
        <div className="text-green-500 text-center text-lg">
          Register Succeeded redirect to login ...
        </div>
      )}
    </form>
  );
};

export default SignupForm;
