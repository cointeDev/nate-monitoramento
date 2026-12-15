import React, { useState } from "react";

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Usa a variável de ambiente da Vercel (ou localhost como garantia no seu PC)
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

      const response = await fetch(`${apiUrl}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "E-mail ou senha inválidos.");
      }

      localStorage.setItem("nate_token", data.token);
      localStorage.setItem("nate_user", JSON.stringify(data.user));
      onLoginSuccess(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F5F2] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-[410px] bg-white border border-[#E3E5E7] rounded-[18px] shadow-[0_6px_24px_rgba(25,54,83,0.08)] overflow-hidden">
        {/* Cabeçalho com a identidade NATE */}
        <div className="bg-[#193653] text-white px-7 py-8 text-center">
          <div className="relative w-12 h-12 border-[3px] border-white rounded-[14px] grid place-items-center font-extrabold text-2xl text-white mx-auto mb-3">
            N
            <span className="absolute -right-[5px] -top-[5px] w-[12px] h-[12px] bg-[#C84B4B] rounded-full border-2 border-[#193653]" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-wider m-0">NATE</h1>
          <p className="text-[11px] opacity-80 tracking-widest uppercase mt-1 mb-0">
            Gestão e Monitoramento
          </p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="p-7 grid gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#193653] m-0">
              Acesso ao sistema
            </h2>
            <p className="text-xs text-[#657582] mt-1 mb-0">
              Entre com suas credenciais para visualizar os indicadores.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-[10px] bg-[#fbecec] border border-[#f5c6c6] text-[#C84B4B] text-xs font-medium">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-[#193653] mb-1.5"
            >
              E-mail institucional
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="admin@nate.edu.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#d8dde1] rounded-[10px] px-3.5 py-2.5 text-sm text-[#1e2d3b] outline-none focus:border-[#193653] transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-[#193653] mb-1.5"
            >
              Senha
            </label>
            <input
              id="password"
              type="password"
              required
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#d8dde1] rounded-[10px] px-3.5 py-2.5 text-sm text-[#1e2d3b] outline-none focus:border-[#193653] transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full bg-[#C84B4B] hover:bg-[#b53e3e] disabled:opacity-60 text-white font-bold text-sm py-3 rounded-[10px] cursor-pointer transition-colors border-0"
          >
            {loading ? "Autenticando..." : "Entrar no painel"}
          </button>

          <div className="text-center text-[11px] text-[#657582] bg-[#f8f9fa] p-2.5 rounded-lg border border-[#E3E5E7]">
            Teste rápido: <b>admin@nate.edu.br</b> | Senha: <b>123456</b>
          </div>
        </form>
      </div>

      <p className="text-[11px] text-[#657582] mt-5 text-center">
        Rede de Núcleos de Apoio em Tecnologias Educacionais
      </p>
    </div>
  );
}
