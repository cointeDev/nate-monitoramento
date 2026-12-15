import React from "react";

export default function Topbar({
  currentMenuLabel,
  selectedYear,
  onYearChange,
  user,
}) {
  return (
    <div className="flex items-center justify-between mb-5 md:mb-7 gap-4">
      <div className="text-[13px] text-[#657582]">
        NATE &nbsp;/&nbsp; <b className="text-[#193653]">{currentMenuLabel}</b>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden md:inline text-[13px] text-[#193653] font-semibold">
          {user?.name || "Assessoria NATE"}
        </span>
        <select
          value={selectedYear}
          onChange={(e) => onYearChange(e.target.value)}
          className="border border-[#d8dde1] bg-white rounded-[9px] py-2.5 px-3 text-[#193653] min-w-[110px] sm:min-w-[130px] text-sm outline-none focus:border-[#193653]"
        >
          <option value="2026">2026</option>
          <option value="2025">2025</option>
          <option value="2024">2024</option>
        </select>
      </div>
    </div>
  );
}
