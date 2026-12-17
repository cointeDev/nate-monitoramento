import React, { useMemo, useState } from "react";
import {
  COMMUNITY_ADMINS,
  COMMUNITY_SERVIDORES,
  COMMUNITY_CATEGORIES,
  INITIAL_FORUM_POSTS,
} from "../data/mockData";
import AdminProfiles from "./comunidade/AdminProfiles";
import ServidorProfiles from "./comunidade/ServidorProfiles";
import CommunityStats from "./comunidade/CommunityStats";
import ForumPostList from "./comunidade/ForumPostList";
import NewPostModal from "./comunidade/NewPostModal";

export default function ComunidadeView({ user }) {
  const [posts, setPosts] = useState(INITIAL_FORUM_POSTS);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Junta admins e servidores para facilitar a busca de autor
  const allMembers = useMemo(
    () => [...COMMUNITY_ADMINS, ...COMMUNITY_SERVIDORES],
    [],
  );

  const getAuthorById = (authorId) => {
    if (authorId === "current-user") {
      return {
        id: "current-user",
        name: user?.name || "Você",
        unit: "Usuário logado",
        initials: (user?.name || "VC").slice(0, 2).toUpperCase(),
        color: "bg-[#193653]",
      };
    }
    return allMembers.find((member) => member.id === authorId);
  };

  const selectedMember = selectedUserId ? getAuthorById(selectedUserId) : null;

  // Filtra os tópicos por autor selecionado, categoria e busca de texto
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesUser = !selectedUserId || post.authorId === selectedUserId;
      const matchesCategory =
        selectedCategory === "Todas" || post.category === selectedCategory;
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query);

      return matchesUser && matchesCategory && matchesSearch;
    });
  }, [posts, selectedUserId, selectedCategory, searchTerm]);

  const totalReplies = posts.reduce(
    (acc, post) => acc + post.replies.length,
    0,
  );

  const handleCreatePost = ({ title, category, content }) => {
    const newPost = {
      id: Date.now(),
      authorId: "current-user",
      title,
      category,
      content,
      createdAt: "Agora mesmo",
      replies: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setSelectedUserId(null);
    setSelectedCategory("Todas");
  };

  const handleAddReply = (postId, content) => {
    const newReply = {
      id: Date.now(),
      authorId: "current-user",
      content,
      createdAt: "Agora mesmo",
    };

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, replies: [...post.replies, newReply] }
          : post,
      ),
    );
  };

  return (
    <section>
      {/* Cabeçalho da Página */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5 mb-6">
        <div>
          <h1 className="m-0 text-[#193653] text-[25px] md:text-[30px] font-bold tracking-[-0.7px]">
            Comunidade
          </h1>
          <p className="mt-1.5 mb-0 text-[#657582] text-sm">
            Fórum para troca de experiências, dúvidas e práticas entre os
            núcleos
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="border-0 bg-[#C84B4B] hover:bg-[#b53e3e] text-white font-bold text-sm py-2.5 px-4 rounded-[9px] cursor-pointer transition-colors"
        >
          + Novo tópico
        </button>
      </div>

      {/* Perfis Maiores: Administradores */}
      <AdminProfiles
        admins={COMMUNITY_ADMINS}
        selectedUserId={selectedUserId}
        onSelectUser={setSelectedUserId}
      />

      {/* Grid Principal (mesma proporção da tela de Monitoramento) */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.45fr)_minmax(280px,1fr)] gap-[17px]">
        <div className="grid gap-[15px] content-start">
          {/* Card de destaque quando um perfil está selecionado */}
          {selectedMember && (
            <div className="bg-[#edf2f7] border border-[#193653]/20 rounded-[15px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <strong className="block text-sm text-[#193653]">
                  Mostrando tópicos de: {selectedMember.name}
                </strong>
                <span className="text-xs text-[#657582]">
                  {selectedMember.role} · {selectedMember.unit} ·{" "}
                  {selectedMember.email}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUserId(null)}
                className="border border-[#193653] bg-white text-[#193653] text-xs font-bold px-3 py-1.5 rounded-[8px] cursor-pointer self-start sm:self-center"
              >
                Limpar filtro
              </button>
            </div>
          )}

          {/* Barra de busca e filtro por categoria */}
          <div className="bg-white border border-[#E3E5E7] rounded-[15px] shadow-[0_3px_14px_rgba(25,54,83,0.07)] p-4 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar no fórum..."
              className="flex-1 border border-[#d8dde1] rounded-[9px] py-2 px-3 text-sm text-[#1e2d3b] outline-none focus:border-[#193653]"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-[#d8dde1] bg-white rounded-[9px] py-2 px-3 text-[#193653] min-w-[170px] text-sm outline-none focus:border-[#193653]"
            >
              {COMMUNITY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Lista de Tópicos */}
          <ForumPostList
            posts={filteredPosts}
            getAuthorById={getAuthorById}
            onAddReply={handleAddReply}
          />
        </div>

        {/* Coluna Lateral */}
        <div className="grid gap-[17px] content-start">
          <ServidorProfiles
            servidores={COMMUNITY_SERVIDORES}
            selectedUserId={selectedUserId}
            onSelectUser={setSelectedUserId}
          />
          <CommunityStats
            totalPosts={posts.length}
            totalReplies={totalReplies}
            totalMembers={allMembers.length}
          />
        </div>
      </div>

      {/* Modal de Novo Tópico */}
      <NewPostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        categories={COMMUNITY_CATEGORIES}
        onCreatePost={handleCreatePost}
      />
    </section>
  );
}
