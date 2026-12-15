import React, { useState } from "react";
import { PERIOD_DATA } from "../data/mockData";
import KpiGrid from "./monitoramento/KpiGrid";
import GoalsProgress from "./monitoramento/GoalsProgress";
import DirecChart from "./monitoramento/DirecChart";
import StatusTable from "./monitoramento/StatusTable";
import RecentActivities from "./monitoramento/RecentActivities";
import AttentionPoints from "./monitoramento/AttentionPoints";
import NetworkNumbers from "./monitoramento/NetworkNumbers";

export default function MonitoramentoView({ onNavigate }) {
  const [period, setPeriod] = useState("ano");
  const currentStats = PERIOD_DATA[period];

  return (
    <section>
      {/* Cabeçalho da Página */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5 mb-6">
        <div>
          <h1 className="m-0 text-[#193653] text-[25px] md:text-[30px] font-bold tracking-[-0.7px]">
            Monitoramento
          </h1>
          <p className="mt-1.5 mb-0 text-[#657582] text-sm">
            Acompanhamento dos resultados da rede NATE
          </p>
        </div>

        <div>
          <label
            htmlFor="period"
            className="block text-[#657582] text-[11px] mb-1.5 uppercase"
          >
            Período de acompanhamento
          </label>
          <select
            id="period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="border border-[#d8dde1] bg-white rounded-[9px] py-2.5 px-3 text-[#193653] min-w-[160px] text-sm outline-none focus:border-[#193653]"
          >
            <option value="ano">Ano completo</option>
            <option value="sem1">1º semestre</option>
            <option value="sem2">2º semestre</option>
          </select>
        </div>
      </div>

      {/* Cards de KPIs */}
      <KpiGrid stats={currentStats} />

      {/* Grid de Conteúdo */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.45fr)_minmax(300px,1fr)] gap-[17px]">
        <div className="grid gap-[17px] content-start">
          <GoalsProgress
            goals={currentStats.goals}
            caption={currentStats.caption}
          />
          <DirecChart />
          <StatusTable />
        </div>

        <div className="grid gap-[17px] content-start">
          <RecentActivities onViewAll={() => onNavigate("atividades")} />
          <AttentionPoints />
          <NetworkNumbers />
        </div>
      </div>
    </section>
  );
}
