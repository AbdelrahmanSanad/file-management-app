import Link from "next/link";
import React from "react";

const HomeWrapper = () => {
  return (
    <main className="flex flex-col gap-44">
      <h1 className=" text-background"> Welcme to File Management System</h1>
      <div className="flex justify-center gap-4 lg:gap-44 items-center">
        <Link
          href={"/signup"}
          className="block bg-white text-black rounded-2xl text-center px-10 py-3 text-lg font-semibold hover:bg-transparent border border-white cursor-pointer hover:text-white "
          type="button"
        >
          {" "}
          Join us{" "}
        </Link>
        <Link
          href={"/login"}
          className="text-lg cursor-pointer text-white border border-white font-semibold px-10 py-3 rounded-2xl"
          type="button"
        >
          {" "}
          Login{" "}
        </Link>
      </div>
    </main>
  );
};

export default HomeWrapper;
