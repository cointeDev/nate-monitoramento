import React from "react";

export default function KpiGrid({ stats }) {
  const kpis = [
    {
      icon: "▤",
      value: stats.activities,
      label: "Atividades registradas",
      iconStyle: "bg-[#edf2f7] text-[#193653]",
    },
    {
      icon: "▦",
      value: 16,
      label: "DIRECs acompanhadas",
      iconStyle: "bg-[#faeeee] text-[#C84B4B]",
    },
    {
      icon: "◎",
      value: `${stats.goals}%`,
      label: "Metas alcançadas",
      iconStyle: "bg-[#edf5ef] text-[#27845D]",
    },
    {
      icon: "▧",
      value: stats.evidence,
      label: "Evidências registradas",
      iconStyle: "bg-[#fbf4e9] text-[#b77926]",
    },
  ];

  return (
    <div className="grid grid-cols-1 min-[390px]:grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-[15px] mb-[18px]">
      {kpis.map((kpi, index) => (
        <article
          key={index}
          className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-3.5 md:p-[18px] flex items-center gap-2.5 md:gap-3.5 min-h-[95px] md:min-h-[112px]"
        >
          <div
            className={`w-9 h-9 md:w-12 md:h-12 rounded-[13px] grid place-items-center text-lg md:text-[23px] shrink-0 ${kpi.iconStyle}`}
          >
            {kpi.icon}
          </div>
          <div>
            <strong className="block text-[22px] md:text-[27px] text-[#193653] leading-[1.1]">
              {kpi.value}
            </strong>
            <span className="block text-[11px] md:text-xs text-[#657582] mt-1 leading-snug">
              {kpi.label}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
