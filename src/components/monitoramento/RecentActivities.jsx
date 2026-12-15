import React from "react";
import { RECENT_ACTIVITIES } from "../../data/mockData";

export default function RecentActivities({ onViewAll }) {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 className="text-base font-bold text-[#193653] m-0">
          Atividades recentes
        </h2>
        <button
          onClick={onViewAll}
          className="border-0 bg-transparent text-[#C84B4B] text-xs font-bold cursor-pointer hover:underline"
        >
          Ver todas →
        </button>
      </div>

      <div className="grid">
        {RECENT_ACTIVITIES.map((act, idx) => (
          <div
            key={idx}
            className="flex gap-3 py-3 border-b border-[#E3E5E7] last:border-0 last:pb-0"
          >
            <div className="w-[34px] h-[34px] rounded-[10px] bg-[#f8eeee] text-[#C84B4B] grid place-items-center shrink-0">
              {act.icon}
            </div>
            <div>
              <strong className="block text-xs text-[#193653] mb-1">
                {act.title}
              </strong>
              <span className="text-[11px] text-[#657582]">{act.meta}</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
