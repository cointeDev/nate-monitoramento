import React from "react";

export default function AttentionPoints() {
  return (
    <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 className="text-base font-bold text-[#193653] m-0">
          Pontos de atenção
        </h2>
        <span className="text-[11px] text-[#657582]">Acompanhamento</span>
      </div>

      <div className="p-3 rounded-[10px] bg-[#fbf5ed] mt-2.5 text-xs text-[#76562d] leading-relaxed">
        <b>DIREC 05</b>
        <br />
        Registros abaixo do esperado no período. Verifique as atividades e
        evidências vinculadas.
      </div>

      <div className="p-3 rounded-[10px] bg-[#fbf5ed] mt-2.5 text-xs text-[#76562d] leading-relaxed">
        <b>Indicadores pendentes</b>
        <br />
        Há atividades aguardando atualização de status ou inclusão de
        evidências.
      </div>
    </article>
  );
}
