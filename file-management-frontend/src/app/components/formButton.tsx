import React, { ReactNode } from "react";
interface props {
  loading: boolean;
  children: ReactNode;
}
const FormButton: React.FC<props> = ({ loading, children }) => {
  return (
    <button
      className="block bg-white text-black rounded-2xl text-center px-10 py-3 text-lg font-semibold hover:bg-transparent border border-white cursor-pointer hover:text-white "
      type="submit"
      disabled={loading}
    >
      {" "}
      {loading ? "loading..." : `${children}`}
    </button>
  );
};

export default FormButton;
