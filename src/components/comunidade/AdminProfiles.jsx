import React from "react";

export default function AdminProfiles({
  admins,
  selectedUserId,
  onSelectUser,
}) {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5 mb-[18px]">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 className="text-base font-bold text-[#193653] m-0">
          Administradores da Rede
        </h2>
        <span className="text-[11px] text-[#657582]">
          Clique em um perfil para filtrar tópicos
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {admins.map((admin) => {
          const isSelected = selectedUserId === admin.id;
          return (
            <button
              key={admin.id}
              type="button"
              onClick={() => onSelectUser(isSelected ? null : admin.id)}
              className={`text-left w-full p-4 rounded-[13px] border transition-all cursor-pointer flex items-start gap-3.5 ${
                isSelected
                  ? "bg-[#edf2f7] border-[#193653] shadow-sm"
                  : "bg-[#fafbfc] border-[#E3E5E7] hover:border-[#193653] hover:bg-white"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-[13px] ${admin.color} text-white font-bold text-base grid place-items-center shrink-0`}
              >
                {admin.initials}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-sm text-[#193653] truncate">
                    {admin.name}
                  </strong>
                </div>
                <span className="inline-block mt-1 py-0.5 px-2 rounded-[20px] text-[10px] font-bold bg-[#faeeee] text-[#C84B4B]">
                  {admin.badge}
                </span>
                <p className="text-xs text-[#657582] mt-1.5 mb-0 leading-snug">
                  {admin.role} · {admin.unit}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </article>
  );
}
