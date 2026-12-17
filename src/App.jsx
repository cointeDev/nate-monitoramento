import React, { useState } from "react";
import { MENU_ITEMS, PLACEHOLDER_SECTIONS } from "./data/mockData";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import MonitoramentoView from "./components/MonitoramentoView";
import PlaceholderView from "./components/PlaceholderView";
import ComunidadeView from "./components/ComunidadeView";
import Login from "./components/Login";

export default function App() {
  // Verifica se já existe um usuário salvo no navegador ao abrir a página
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("nate_user");
    const token = localStorage.getItem("nate_token");
    return savedUser && token ? JSON.parse(savedUser) : null;
  });

  const [activeSection, setActiveSection] = useState("monitoramento");
  const [selectedYear, setSelectedYear] = useState("2026");

  // Função para deslogar e voltar para a tela de Login
  const handleLogout = () => {
    localStorage.removeItem("nate_token");
    localStorage.removeItem("nate_user");
    setUser(null);
  };

  // Se não estiver logado, renderiza apenas a tela de Login
  if (!user) {
    return <Login onLoginSuccess={(loggedUser) => setUser(loggedUser)} />;
  }

  const currentMenuLabel =
    MENU_ITEMS.find((item) => item.id === activeSection)?.label ||
    "Monitoramento";

  return (
    <div className="block md:flex min-h-screen bg-[#F6F5F2] text-[#1e2d3b]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onLogout={handleLogout}
      />

      <main className="flex-1 min-w-0 py-5 px-3.5 md:p-6 lg:pt-7 lg:px-8.5 lg:pb-10">
        <Topbar
          currentMenuLabel={currentMenuLabel}
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          user={user}
        />

        {activeSection === "monitoramento" ? (
          <MonitoramentoView onNavigate={setActiveSection} />
        ) : activeSection === "comunidade" ? (
          <ComunidadeView user={user} />
        ) : (
          <PlaceholderView data={PLACEHOLDER_SECTIONS[activeSection]} />
        )}
      </main>
    </div>
  );
}
