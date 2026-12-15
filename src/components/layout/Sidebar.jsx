import React from "react";
import logoNate from "../../assets/002_LOGO_NATE_COLOR_CLARO.png";
import { MENU_ITEMS } from "../../data/mockData";

export default function Sidebar({ activeSection, onSelectSection, onLogout }) {
  return (
    <aside className="w-full md:w-[215px] lg:w-[250px] bg-[#193653] text-white p-3.5 md:py-6 md:px-4 flex flex-col shrink-0">
      <div className="flex items-center justify-between">
        <img
          src={logoNate}
          alt="Logo NATE"
          className="w-[120px] md:w-[150px]"
        />

        {/* Botão de Sair visível apenas no celular */}
        <button
          type="button"
          onClick={onLogout}
          className="md:hidden text-xs font-semibold text-white/80 hover:text-white bg-white/10 px-3 py-1.5 rounded-[8px] border-0 cursor-pointer"
        >
          Sair
        </button>
      </div>

      <div className="hidden md:block text-[10px] tracking-[1.5px] uppercase opacity-60 px-3 pt-3 pb-2">
        Menu principal
      </div>

      <nav className="flex md:grid overflow-x-auto gap-1.5 mt-3 md:mt-0">
        {MENU_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectSection(item.id)}
              className={`border-0 text-left px-3 py-2.5 md:px-3.5 md:py-3 rounded-[10px] cursor-pointer text-xs md:text-sm flex items-center gap-3 whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-[#C84B4B] text-white font-bold"
                  : "bg-transparent text-[#eaf0f5] hover:bg-white/10"
              }`}
            >
              <span className="hidden md:inline-block w-5 text-center text-[17px]">
                {item.icon}
              </span>
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Rodapé com botão de Sair e texto institucional */}
      <div className="hidden md:block mt-auto pt-3">
        <button
          type="button"
          onClick={onLogout}
          className="w-full mb-3 border-0 text-left px-3.5 py-2.5 rounded-[10px] cursor-pointer text-sm flex items-center gap-3 text-[#eaf0f5] hover:bg-[#C84B4B]/20 hover:text-white transition-colors bg-transparent"
        >
          <span className="w-5 flex justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-[#C84B4B]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </span>
          Sair do sistema
        </button>

        <div className="pt-3 px-3 border-t border-white/15 text-[11px] leading-relaxed opacity-75">
          Ambiente de apoio e colaboração
          <br />
          Rede de Núcleos de Apoio em Tecnologias Educacionais
        </div>
      </div>
    </aside>
  );
}
