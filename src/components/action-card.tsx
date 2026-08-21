import { ArrowRight } from "lucide-react";
import React from "react";

type actionCardProps = {
  icon: React.ReactNode;
  number: string;
  title: string;
  text: string;
};

const ActionCard = ({ icon, number, text, title }: actionCardProps) => {
  return (
    <article className="group rounded-4xl border border-slate-200 bg-[#f8faf6] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c7e56d] hover:shadow-xl sm:p-9">
      <div className="flex items-start justify-between">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#dfeec3] text-[#496d2b] transition group-hover:bg-[#c7e56d]">
          {icon}
        </div>
        <span className="text-4xl font-black text-slate-200">{number}</span>
      </div>
      <h3 className="mt-8 text-2xl font-black">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{text}</p>
      <a
        href="#contact"
        className="mt-6 inline-flex items-center gap-2 font-bold text-[#496d2b]"
      >
        En savoir plus <ArrowRight size={17} />
      </a>
    </article>
  );
};

export default ActionCard;
