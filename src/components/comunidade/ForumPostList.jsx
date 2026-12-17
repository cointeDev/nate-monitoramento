import React, { useState } from "react";

const CATEGORY_BADGE_STYLES = {
  Avisos: "bg-[#fbecec] text-[#C84B4B]",
  Dúvidas: "bg-[#fff4df] text-[#9b6b1c]",
  "Boas práticas": "bg-[#eaf5ef] text-[#27845D]",
  "Ferramentas digitais": "bg-[#edf2f7] text-[#193653]",
};

export default function ForumPostList({ posts, getAuthorById, onAddReply }) {
  const [expandedPostId, setExpandedPostId] = useState(null);
  const [replyText, setReplyText] = useState({});

  const togglePost = (postId) => {
    setExpandedPostId((prev) => (prev === postId ? null : postId));
  };

  const handleReplySubmit = (e, postId) => {
    e.preventDefault();
    const text = (replyText[postId] || "").trim();
    if (!text) return;

    onAddReply(postId, text);
    setReplyText((prev) => ({ ...prev, [postId]: "" }));
  };

  if (posts.length === 0) {
    return (
      <article className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-8 text-center">
        <p className="text-sm font-semibold text-[#193653] m-0">
          Nenhum tópico encontrado.
        </p>
        <p className="text-xs text-[#657582] mt-1 mb-0">
          Tente limpar os filtros ou clique em "Novo tópico" para iniciar uma
          conversa.
        </p>
      </article>
    );
  }

  return (
    <div className="grid gap-[15px]">
      {posts.map((post) => {
        const author = getAuthorById(post.authorId);
        const isExpanded = expandedPostId === post.id;
        const badgeStyle =
          CATEGORY_BADGE_STYLES[post.category] || "bg-[#edf2f7] text-[#193653]";

        return (
          <article
            key={post.id}
            className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-5"
          >
            {/* Cabeçalho do post */}
            <div className="flex items-start justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-9 h-9 rounded-[10px] ${
                    author?.color || "bg-[#193653]"
                  } text-white text-xs font-bold grid place-items-center shrink-0`}
                >
                  {author?.initials || "US"}
                </div>
                <div className="min-w-0">
                  <strong className="block text-xs text-[#193653] truncate">
                    {author?.name || "Usuário da rede"}
                  </strong>
                  <span className="text-[11px] text-[#657582]">
                    {author?.unit || "NATE"} · {post.createdAt}
                  </span>
                </div>
              </div>

              <span
                className={`inline-block py-1 px-2.5 rounded-[20px] text-[10px] font-bold shrink-0 ${badgeStyle}`}
              >
                {post.category}
              </span>
            </div>

            {/* Título e conteúdo */}
            <h3 className="text-[15px] font-bold text-[#193653] mt-3 mb-1.5">
              {post.title}
            </h3>
            <p className="text-xs text-[#344653] leading-relaxed m-0">
              {post.content}
            </p>

            {/* Rodapé do post */}
            <div className="mt-4 pt-3 border-t border-[#E3E5E7] flex items-center justify-between">
              <button
                type="button"
                onClick={() => togglePost(post.id)}
                className="border-0 bg-transparent text-[#C84B4B] text-xs font-bold cursor-pointer hover:underline p-0"
              >
                {isExpanded
                  ? "Ocultar respostas"
                  : `Ver respostas (${post.replies.length})`}
              </button>
            </div>

            {/* Área de respostas e formulário */}
            {isExpanded && (
              <div className="mt-3.5 grid gap-2.5">
                {post.replies.map((reply) => {
                  const replyAuthor = getAuthorById(reply.authorId);
                  return (
                    <div
                      key={reply.id}
                      className="p-3 rounded-[10px] bg-[#f8f9fa] border border-[#E3E5E7]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <strong className="text-[11px] text-[#193653]">
                          {replyAuthor?.name || "Usuário"} ·{" "}
                          <span className="font-normal text-[#657582]">
                            {replyAuthor?.unit || "NATE"}
                          </span>
                        </strong>
                        <span className="text-[10px] text-[#657582]">
                          {reply.createdAt}
                        </span>
                      </div>
                      <p className="text-xs text-[#344653] m-0 leading-relaxed">
                        {reply.content}
                      </p>
                    </div>
                  );
                })}

                <form
                  onSubmit={(e) => handleReplySubmit(e, post.id)}
                  className="flex flex-col sm:flex-row gap-2 mt-1"
                >
                  <input
                    type="text"
                    value={replyText[post.id] || ""}
                    onChange={(e) =>
                      setReplyText((prev) => ({
                        ...prev,
                        [post.id]: e.target.value,
                      }))
                    }
                    placeholder="Escreva uma resposta..."
                    className="flex-1 border border-[#d8dde1] rounded-[9px] px-3 py-2 text-xs text-[#1e2d3b] outline-none focus:border-[#193653]"
                  />
                  <button
                    type="submit"
                    className="border-0 bg-[#193653] hover:bg-[#12283e] text-white text-xs font-bold px-4 py-2 rounded-[9px] cursor-pointer shrink-0"
                  >
                    Responder
                  </button>
                </form>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
