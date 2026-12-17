import React from "react";

export default function ServidorProfiles({
  servidores,
  selectedUserId,
  onSelectUser,
}) {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5">
      <div className="flex justify-between items-center gap-3 mb-3.5">
        <h2 className="text-base font-bold text-[#193653] m-0">Servidores</h2>
        <span className="text-[11px] text-[#657582]">
          {servidores.length} membros
        </span>
      </div>

      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-1 gap-2">
        {servidores.map((srv) => {
          const isSelected = selectedUserId === srv.id;
          return (
            <button
              key={srv.id}
              type="button"
              onClick={() => onSelectUser(isSelected ? null : srv.id)}
              className={`w-full text-left p-2.5 rounded-[10px] border transition-colors cursor-pointer flex items-center gap-2.5 ${
                isSelected
                  ? "bg-[#edf2f7] border-[#193653]"
                  : "bg-white border-[#E3E5E7] hover:bg-[#f8f9fa]"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-[9px] ${srv.color} text-white text-[11px] font-bold grid place-items-center shrink-0`}
              >
                {srv.initials}
              </div>
              <div className="min-w-0">
                <strong className="block text-xs text-[#193653] truncate">
                  {srv.name}
                </strong>
                <span className="block text-[10px] text-[#657582] truncate">
                  {srv.unit}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </article>
  );
}
