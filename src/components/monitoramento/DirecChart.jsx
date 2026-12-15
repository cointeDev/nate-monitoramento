import React from "react";
import { DIREC_BARS } from "../../data/mockData";

export default function DirecChart() {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 className="text-base font-bold text-[#193653] m-0">
          Atividades por DIREC
        </h2>
        <span className="text-[11px] text-[#657582]">
          Quantidade registrada
        </span>
      </div>

      <div className="grid gap-[13px]">
        {DIREC_BARS.map((direc) => (
          <div
            key={direc.name}
            className="grid grid-cols-[75px_1fr_40px] gap-2.5 items-center text-xs"
          >
            <span>{direc.name}</span>
            <div className="h-[11px] bg-[#edf0f2] rounded-[20px] overflow-hidden">
              <div
                className={`h-full rounded-[20px] ${direc.color}`}
                style={{ width: direc.width }}
              />
            </div>
            <b className="text-right text-[#193653]">{direc.count}</b>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#657582] mt-3 mb-0">
        Visualização ilustrativa das cinco DIRECs com maior número de registros.
      </p>
    </article>
  );
}
