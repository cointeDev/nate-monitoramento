import React from "react";

export default function NetworkNumbers() {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 className="text-base font-bold text-[#193653] m-0">
          Rede em números
        </h2>
      </div>

      <div className="grid grid-cols-[75px_1fr_40px] gap-2.5 items-center text-xs">
        <span>Com registros</span>
        <div className="h-[11px] bg-[#edf0f2] rounded-[20px] overflow-hidden">
          <div className="h-full rounded-[20px] bg-[#27845D] w-full" />
        </div>
        <b className="text-right text-[#193653]">16/16</b>
      </div>

      <div className="grid grid-cols-[75px_1fr_40px] gap-2.5 items-center text-xs mt-3.5">
        <span>Com evidências</span>
        <div className="h-[11px] bg-[#edf0f2] rounded-[20px] overflow-hidden">
          <div className="h-full rounded-[20px] bg-[#4D83B5] w-[81%]" />
        </div>
        <b className="text-right text-[#193653]">13/16</b>
      </div>

      <p className="text-xs text-[#657582] mt-3 mb-0">
        Acompanhe a participação das unidades ao longo do período.
      </p>
    </article>
  );
}
