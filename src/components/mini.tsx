import React from "react";
type minProps = {
  icon: React.ReactNode;
  title: string;
  text: string;
};

const Mini = ({icon,text,title}:minProps) => {
  return (
    <div className="flex gap-4">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-[#496d2b]">
        {icon}
      </div>
      <div>
        <h3 className="font-black">{title}</h3>
        <p className="mt-1 leading-6 text-slate-600">{text}</p>
      </div>
    </div>
  );
};

export default Mini;
