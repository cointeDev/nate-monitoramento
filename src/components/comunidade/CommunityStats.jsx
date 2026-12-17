import React from "react";

export default function CommunityStats({
  totalPosts,
  totalReplies,
  totalMembers,
}) {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 className="text-base font-bold text-[#193653] m-0">
          Resumo do fórum
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-2.5 rounded-[10px] bg-[#edf2f7]">
          <strong className="block text-lg text-[#193653]">{totalPosts}</strong>
          <span className="text-[10px] text-[#657582]">Tópicos</span>
        </div>
        <div className="p-2.5 rounded-[10px] bg-[#edf5ef]">
          <strong className="block text-lg text-[#27845D]">
            {totalReplies}
          </strong>
          <span className="text-[10px] text-[#657582]">Respostas</span>
        </div>
        <div className="p-2.5 rounded-[10px] bg-[#faeeee]">
          <strong className="block text-lg text-[#C84B4B]">
            {totalMembers}
          </strong>
          <span className="text-[10px] text-[#657582]">Membros</span>
        </div>
      </div>

      <p className="text-xs text-[#657582] mt-3 mb-0">
        Espaço colaborativo para troca de experiências entre as DIRECs.
      </p>
    </article>
  );
}
