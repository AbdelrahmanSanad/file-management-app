"use client";
import React from "react";
import { LoginFormData, loginSchema } from "@/app/signup/validations";
import { useRouter } from "next/navigation";
import FormInput from "@/app/components/formHooInputs/formInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "@/app/lib/hooks/useLogin";
import { loginValues } from "@/app/signup/initialValues";
import Cookies from "js-cookie";

const LoginForm = () => {
  const router = useRouter();
  const { mutate: login, isPending, isError, isSuccess, data } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "all",
    reValidateMode: "onBlur",
  });
  function submitLogin(values: loginValues) {
    login(
      { email: values.email, password: values.password },
      {
        onSuccess: (data) => {
          if (data?.accessToken) {
            Cookies.set("token", data.accessToken, {
              expires: 5,
              sameSite: "lax",
            });
            router.push("/userDashboard");
          }
        },
        onError: (error) => {
          console.error(error);
        },
      }
    );
  }
  return (
    <form onSubmit={handleSubmit(submitLogin)} className="flex flex-col gap-10">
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

      <button
        className="block bg-white text-black rounded-2xl text-center px-10 py-3 text-lg font-semibold hover:bg-transparent border border-white cursor-pointer hover:text-white "
        type="submit"
      >
        {" "}
        {isPending ? "loading..." : "Login "}
      </button>
      {isSuccess && (
        <div className="text-green-500 text-center text-lg">
          Register Succeeded redirect to user profile ...
        </div>
      )}
      {isError && (
        <div className="text-red-500 text-center text-lg">
          Invalid email or password
        </div>
      )}
    </form>
  );
};

export default LoginForm;
