import React from "react";

type filedProps = {
  label: string;
  placeholder: string;
  type?: string;
};

const Field = ({ label, placeholder, type }: filedProps) => {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-normal outline-none transition focus:border-[#8da84e] focus:ring-4 focus:ring-[#c7e56d]/25"
      />
    </label>
  );
};

export default Field;
