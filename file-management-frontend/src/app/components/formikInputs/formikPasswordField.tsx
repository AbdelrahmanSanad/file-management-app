import React from "react";
import { useField } from "formik";
import PasswordInput from "../passwordInput";
import { formikFieldsprops } from "@/app/interfaces/formikFieldsProps";

const FormikPasswordField: React.FC<formikFieldsprops> = ({
  label,
  ...props
}) => {
  const [field, meta] = useField(props);

  return (
    <div className="flex flex-col w-fit">
      <label htmlFor={props.id || props.name}> {label}</label>
      <PasswordInput
        {...field}
        {...props}
        value={field.value || ""}
        error={meta.touched && meta.error ? true : false}
        key={"passwordSignup"}
      />
      {meta.touched && meta.error ? (
        <div className="error text-red-400">{meta.error}</div>
      ) : null}
    </div>
  );
};

export default FormikPasswordField;
