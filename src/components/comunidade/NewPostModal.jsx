import React, { useState } from "react";

export default function NewPostModal({
  isOpen,
  onClose,
  categories,
  onCreatePost,
}) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Dúvidas");
  const [content, setContent] = useState("");

  if (!isOpen) return null;

  const availableCategories = categories.filter((cat) => cat !== "Todas");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    onCreatePost({
      title: title.trim(),
      category,
      content: content.trim(),
    });

    setTitle("");
    setCategory("Dúvidas");
    setContent("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#193653]/40 flex items-center justify-center p-4">
      <div className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_12px_36px_rgba(25,54,83,0.2)] w-full max-w-[520px] overflow-hidden">
        <div className="flex justify-between items-center px-5 py-4 border-b border-[#E3E5E7]">
          <h2 className="text-base font-bold text-[#193653] m-0">
            Novo tópico no fórum
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="border-0 bg-transparent text-[#657582] hover:text-[#193653] text-xl leading-none cursor-pointer"
            aria-label="Fechar"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 grid gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#193653] mb-1.5">
              Título
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Dúvida sobre envio de evidências"
              className="w-full border border-[#d8dde1] rounded-[9px] px-3 py-2.5 text-sm text-[#1e2d3b] outline-none focus:border-[#193653]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#193653] mb-1.5">
              Categoria
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-[#d8dde1] bg-white rounded-[9px] px-3 py-2.5 text-sm text-[#193653] outline-none focus:border-[#193653]"
            >
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#193653] mb-1.5">
              Mensagem
            </label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Descreva sua dúvida, aviso ou prática..."
              className="w-full border border-[#d8dde1] rounded-[9px] px-3 py-2.5 text-sm text-[#1e2d3b] outline-none focus:border-[#193653] resize-y"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#d8dde1] bg-white text-[#657582] hover:text-[#193653] text-xs font-bold px-4 py-2.5 rounded-[9px] cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="border-0 bg-[#C84B4B] hover:bg-[#b53e3e] text-white text-xs font-bold px-4 py-2.5 rounded-[9px] cursor-pointer"
            >
              Publicar tópico
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
