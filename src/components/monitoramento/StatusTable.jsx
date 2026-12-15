import React from "react";
import { STATUS_INDICATORS } from "../../data/mockData";

export default function StatusTable() {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 className="text-base font-bold text-[#193653] m-0">
          Indicadores por status
        </h2>
        <span className="text-[11px] text-[#657582]">
          Distribuição das atividades
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="border-collapse w-full text-xs min-w-[520px]">
          <thead>
            <tr>
              <th className="text-left text-[#657582] font-semibold bg-[#f8f9fa] py-3 px-2.5 border-b border-[#E3E5E7]">
                Status
              </th>
              <th className="text-left text-[#657582] font-semibold bg-[#f8f9fa] py-3 px-2.5 border-b border-[#E3E5E7]">
                Quantidade
              </th>
              <th className="text-left text-[#657582] font-semibold bg-[#f8f9fa] py-3 px-2.5 border-b border-[#E3E5E7]">
                Participação
              </th>
            </tr>
          </thead>
          <tbody>
            {STATUS_INDICATORS.map((status) => (
              <tr key={status.label}>
                <td className="py-3 px-2.5 border-b border-[#E3E5E7] text-[#344653]">
                  <span
                    className={`inline-block py-1 px-2 rounded-[20px] text-[10px] font-bold ${status.badgeClass}`}
                  >
                    {status.label}
                  </span>
                </td>
                <td className="py-3 px-2.5 border-b border-[#E3E5E7] text-[#344653]">
                  {status.count}
                </td>
                <td className="py-3 px-2.5 border-b border-[#E3E5E7] text-[#344653]">
                  {status.share}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
