import React from "react";

export default function GoalsProgress({ goals, caption }) {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 className="text-base font-bold text-[#193653] m-0">
          Progresso das metas
        </h2>
        <span className="text-[11px] text-[#657582]">Rede NATE</span>
      </div>
      <div className="flex items-center gap-3.5 mt-4 mb-2.5">
        <div className="h-[13px] rounded-[20px] bg-[#e9ecef] overflow-hidden flex-1">
          <span
            className="h-full block bg-[#C84B4B] rounded-[20px] transition-all duration-300"
            style={{ width: `${goals}%` }}
          />
        </div>
        <div className="text-[22px] font-extrabold text-[#C84B4B]">
          {goals}%
        </div>
      </div>
      <div className="text-xs text-[#657582]">{caption}</div>
    </article>
  );
}
