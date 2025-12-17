/**
 * CINE CASAL - Gerenciador de Coleções de Filmes
 * * Este aplicativo permite gerenciar trilogias e sagas de filmes, marcar progresso,
 * avaliar produções e sortear opções para assistir.
 * * Stack: React + Tailwind CSS + JSON Server
 */

import React, { useState, useEffect } from 'react';
import { Trash2, Star, CheckCircle, Circle, Dices, Film, Plus, Trophy, Loader2, X, Search, Maximize2, Clapperboard, ScrollText, CheckSquare, Square, Save, Image as ImageIcon, ListPlus } from 'lucide-react';

// ==========================================
// COMPONENTES DE UI REUTILIZÁVEIS
// ==========================================

/**
 * Componente de Avaliação Decimal
 * Exibe uma estrela e um input numérico para notas de 0 a 10.
 * * @param {number} value - Valor atual da nota.
 * @param {function} onChange - Função callback ao alterar a nota.
 * @param {object} color - Objeto contendo as classes Tailwind para cores (text, border, ring, fill).
 * @param {string} label - Rótulo exibido acima da nota (ex: "Eu", "Ela").
 */
const DecimalRating = ({ value, onChange, color, label }) => {
  return (
    <div className="flex flex-col items-center">
      <span className={`text-[10px] uppercase tracking-widest font-bold mb-1 opacity-80 ${color.text}`}>
        {label}
      </span>
      <div className={`flex items-center gap-2 px-2 py-1.5 rounded-xl bg-black/60 border ${color.border} backdrop-blur-md shadow-lg transition-all focus-within:ring-2 focus-within:ring-offset-0 ${color.ring}`}>
        <Star size={14} className={value > 0 ? color.fill : "text-gray-500"} fill={value > 0 ? "currentColor" : "none"} strokeWidth={2.5} />
        <input
          type="number" step="0.1" min="0" max="10" value={value === 0 ? '' : value}
          onChange={(e) => {
            let val = parseFloat(e.target.value);
            if (isNaN(val)) val = 0; if (val > 10) val = 10; if (val < 0) val = 0;
            onChange(val);
          }}
          placeholder="-"
          className="w-8 bg-transparent text-lg font-black text-white text-center focus:outline-none placeholder-gray-500 font-sans"
        />
      </div>
    </div>
  );
};

// ==========================================
// MODAIS
// ==========================================

/**
 * Modal para criação de novas coleções.
 * Permite inserir metadados básicos e criar uma lista de filmes manualmente.
 */
const AddTrilogyModal = ({ isOpen, onClose, onAdd }) => {
  // Estados do formulário principal
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  
  // Estados para gerenciamento da lista de filmes interna
  const [movieInput, setMovieInput] = useState("");
  const [moviesList, setMoviesList] = useState([]);

  if (!isOpen) return null;

  // Adiciona um filme à lista temporária
  const handleAddMovie = () => {
    if (!movieInput.trim()) return;
    setMoviesList([...moviesList, { name: movieInput, watched: false }]);
    setMovieInput("");
  };

  // Remove um filme da lista temporária
  const handleRemoveMovie = (index) => {
    setMoviesList(moviesList.filter((_, i) => i !== index));
  };

  // Submete o formulário completo para o componente pai
  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd({ title, image, description, movies: moviesList });
    
    // Reset do formulário
    setTitle(""); setImage(""); setDescription(""); setMoviesList([]); setMovieInput("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-3xl p-6 md:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar" onClick={e => e.stopPropagation()}>
        
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"><X className="text-gray-400 hover:text-white" /></button>
        
        <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
          <Plus className="text-purple-500" /> Nova Coleção
        </h2>

        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Título</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} autoFocus placeholder="Ex: Senhor dos Anéis..." className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"/>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1 flex items-center gap-1"><ImageIcon size={12}/> Imagem (na pasta covers)</label>
                <input type="text" value={image} onChange={e => setImage(e.target.value)} placeholder="Ex: lotr.jpg" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm font-mono"/>
              </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Sinopse</label>
            <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} placeholder="Sobre o que é essa trilogia?" className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm resize-none"/>
          </div>

          {/* Seção de Filmes */}
          <div className="space-y-2 bg-slate-800/30 p-4 rounded-xl border border-slate-700/50">
             <label className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2"><ListPlus size={14}/> Adicionar Filmes ({moviesList.length})</label>
             <div className="flex gap-2">
                <input 
                    type="text" 
                    value={movieInput} 
                    onChange={e => setMovieInput(e.target.value)} 
                    onKeyDown={e => e.key === 'Enter' && handleAddMovie()}
                    placeholder="Nome do filme (ex: A Sociedade do Anel)..." 
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg p-2 text-white text-sm focus:outline-none focus:border-purple-500"
                />
                <button onClick={handleAddMovie} className="bg-slate-700 hover:bg-purple-600 text-white p-2 rounded-lg transition-colors"><Plus size={20}/></button>
             </div>
             
             <div className="max-h-32 overflow-y-auto custom-scrollbar space-y-1 mt-2">
                {moviesList.map((m, i) => (
                    <div key={i} className="flex justify-between items-center bg-slate-900/50 p-2 rounded border border-slate-700/50 text-sm text-gray-300">
                        <span>{i+1}. {m.name}</span>
                        <button onClick={() => handleRemoveMovie(i)} className="text-gray-500 hover:text-red-400"><X size={14}/></button>
                    </div>
                ))}
                {moviesList.length === 0 && <p className="text-gray-600 text-xs italic text-center py-2">Nenhum filme adicionado ainda.</p>}
             </div>
          </div>

          <button onClick={handleSubmit} className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-900/20 transform transition-all active:scale-95 flex items-center justify-center gap-2 mt-2">
            <Save size={20} /> Salvar Coleção
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Modal de Detalhes da Trilogia.
 * Exibe informações detalhadas, permite marcar filmes individuais como assistidos
 * e gerencia o status geral da coleção.
 */
const MovieModal = ({ trilogy, onClose, onUpdate, onDelete }) => {
  if (!trilogy) return null;

  /**
   * Alterna o status de assistido de um filme específico.
   * Verifica se todos os filmes foram assistidos para atualizar o status da trilogia pai automaticamente.
   */
  const toggleMovie = (movieIndex) => {
    const updatedMovies = trilogy.movies.map((movie, index) => 
      index === movieIndex ? { ...movie, watched: !movie.watched } : movie
    );
    
    // Verifica completude
    const allWatched = updatedMovies.every(m => m.watched);
    
    // Atualiza lista de filmes
    onUpdate(trilogy.id, 'movies', updatedMovies);
    
    // Sincroniza status da trilogia (Automação)
    if (allWatched && !trilogy.watched) { onUpdate(trilogy.id, 'watched', true); }
    if (!allWatched && trilogy.watched) { onUpdate(trilogy.id, 'watched', false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="bg-slate-900 border border-slate-700 w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[90vh]" onClick={e => e.stopPropagation()}>
        
        {/* Capa do Filme (Esquerda) */}
        <div className="hidden md:block md:w-[400px] h-full relative bg-black shrink-0">
          <img src={`/covers/${trilogy.image}`} className="w-full h-full object-cover opacity-80" onError={(e) => e.target.src = 'https://via.placeholder.com/400x600/1a1a2e/ffffff?text=Capa'} />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900"></div>
        </div>

        {/* Conteúdo (Direita) */}
        <div className="flex-1 p-6 md:p-8 flex flex-col bg-slate-900 overflow-hidden relative">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors z-10"><X className="text-gray-400 hover:text-white" /></button>
          
          {/* Cabeçalho */}
          <div className="mb-6 shrink-0 pr-10">
             <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">{trilogy.title}</h2>
             <div className="flex flex-wrap gap-4 items-center h-16"> 
                <div onClick={() => onUpdate(trilogy.id, 'watched', !trilogy.watched)} className="cursor-pointer flex items-center gap-3 bg-slate-800/50 px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${trilogy.watched ? "bg-green-500 text-white" : "bg-slate-700 text-gray-400 border border-gray-500"}`}>{trilogy.watched ? <CheckCircle size={14} /> : <Circle size={14} />}</div>
                    <span className={`font-bold uppercase tracking-wider text-sm ${trilogy.watched ? "text-green-400" : "text-gray-300"}`}>{trilogy.watched ? "Assistido" : "Pendente"}</span>
                </div>
                {trilogy.watched && (
                    <div className="flex gap-3 animate-fade-in">
                        <DecimalRating label="Eu" value={trilogy.my_rate} onChange={(val) => onUpdate(trilogy.id, 'my_rate', val)} color={{ text: "text-blue-400", border: "border-blue-500/30", ring: "focus-within:ring-blue-500/50", fill: "text-blue-400" }} />
                        <DecimalRating label="Ela" value={trilogy.her_rate} onChange={(val) => onUpdate(trilogy.id, 'her_rate', val)} color={{ text: "text-pink-400", border: "border-pink-500/30", ring: "focus-within:ring-pink-500/50", fill: "text-pink-400" }} />
                    </div>
                )}
             </div>
          </div>

          {/* Grid de Informações */}
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
            <div className="bg-slate-800/20 p-6 rounded-3xl border border-slate-700/50 flex flex-col h-full overflow-hidden">
                <h3 className="text-purple-400 font-bold uppercase text-xs tracking-widest mb-4 flex items-center gap-2 shrink-0"><ScrollText size={16} /> Sinopse</h3>
                <div className="overflow-y-auto pr-2 custom-scrollbar"><p className="text-gray-300 text-base leading-relaxed font-medium">{trilogy.description || "Sem descrição disponível."}</p></div>
            </div>
            
            <div className="bg-slate-800/40 p-6 rounded-3xl border border-slate-700/50 flex flex-col h-full overflow-hidden">
                <h3 className="text-blue-400 font-bold uppercase text-xs tracking-widest mb-4 flex items-center gap-2 shrink-0"><Clapperboard size={16} /> Lista de Filmes ({trilogy.movies ? trilogy.movies.filter(m => m.watched).length : 0}/{trilogy.movies ? trilogy.movies.length : 0})</h3>
                <div className="overflow-y-auto pr-2 custom-scrollbar flex-1">
                    {trilogy.movies && trilogy.movies.length > 0 ? (
                        <ul className="space-y-3">
                            {trilogy.movies.map((movie, index) => (
                                <li key={index} onClick={() => toggleMovie(index)} className={`group flex items-center gap-4 p-3 rounded-xl transition-all cursor-pointer border ${movie.watched ? "bg-blue-500/10 border-blue-500/30" : "bg-slate-900/50 border-slate-700 hover:border-slate-500"}`}>
                                    <div className={`shrink-0 transition-colors ${movie.watched ? "text-blue-400" : "text-gray-600 group-hover:text-gray-400"}`}>{movie.watched ? <CheckSquare size={20} /> : <Square size={20} />}</div>
                                    <span className={`text-sm font-medium transition-colors ${movie.watched ? "text-blue-100 line-through opacity-70" : "text-gray-300"}`}>{movie.name}</span>
                                </li>
                            ))}
                        </ul>
                    ) : ( <p className="text-gray-500 text-sm italic">Lista de filmes não cadastrada.</p> )}
                </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center shrink-0">
             <span className="text-xs text-gray-600 font-mono">ID: {trilogy.id}</span>
             <button onClick={() => { onDelete(trilogy.id); onClose(); }} className="flex items-center gap-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 px-4 py-2 rounded-lg transition-colors font-medium text-sm"><Trash2 size={16} /> Deletar Coleção</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// TELAS PRINCIPAIS
// ==========================================

/**
 * Tela Principal: Listagem de Trilogias
 * Renderiza o grid de cards, barra de busca e botão de adicionar.
 */
const TrilogyList = ({ trilogies, setTrilogies, fetchTrilogies, loading }) => {
  const [searchTerm, setSearchTerm] = useState(""); 
  const [selectedTrilogy, setSelectedTrilogy] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false); 

  const API_URL = "http://localhost:3000/trilogies";

  // Criação de nova trilogia no backend
  const handleAdd = async (data) => {
    const imageToUse = data.image.trim() ? data.image.trim() : "placeholder.jpg";
    const newTrilogy = { 
        title: data.title, watched: false, my_rate: 0, her_rate: 0, 
        image: imageToUse, description: data.description, movies: data.movies 
    };
    try { await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newTrilogy) }); fetchTrilogies(); } catch (error) { console.error("Erro:", error); }
  };

  // Atualização de dados (Optimistic UI)
  const updateTrilogy = async (id, field, value) => {
    const updatedList = trilogies.map(t => t.id === id ? { ...t, [field]: value } : t);
    setTrilogies(updatedList);
    if (selectedTrilogy && selectedTrilogy.id === id) { setSelectedTrilogy({ ...selectedTrilogy, [field]: value }); }
    try { await fetch(`${API_URL}/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ [field]: value }) }); } catch (error) { console.error("Erro:", error); fetchTrilogies(); }
  };

  const handleDelete = async (id) => {
    setTrilogies(trilogies.filter(t => t.id !== id));
    try { await fetch(`${API_URL}/${id}`, { method: 'DELETE' }); } catch (error) { console.error("Erro:", error); fetchTrilogies(); }
  };

  const filteredTrilogies = trilogies.filter(trilogy => trilogy.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <>
      <div className="flex flex-col h-full w-full gap-4">
        {/* Barra Superior: Busca + Ação */}
        <div className="flex flex-col gap-4 shrink-0 max-w-6xl mx-auto w-full px-4">
            <div className="flex gap-3">
                <div className="flex-1 bg-slate-800/80 p-3 rounded-2xl border border-slate-700/50 backdrop-blur-md shadow-xl flex items-center gap-3 transition-all">
                    <Search className="text-gray-400" />
                    <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Pesquisar..." className="bg-transparent border-none focus:outline-none text-white w-full text-lg"/>
                    {searchTerm && (<button onClick={() => setSearchTerm('')}><X size={20} className="text-gray-500 hover:text-white"/></button>)}
                </div>
                <button onClick={() => setIsAddModalOpen(true)} className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white p-4 rounded-2xl shadow-xl hover:shadow-purple-500/20 transition-all active:scale-95 flex items-center justify-center" title="Adicionar Nova Coleção"><Plus size={24} strokeWidth={3} /></button>
            </div>
        </div>

        {/* Grid de Cards */}
        <div className="flex-1 overflow-y-auto pr-2 pb-20 px-4">
            {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-purple-500" size={50}/></div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 max-w-[1920px] mx-auto">
                {filteredTrilogies.map((trilogy) => (
                    <div key={trilogy.id} className={`relative group overflow-hidden rounded-2xl transition-all duration-300 ${trilogy.watched ? "opacity-75 hover:opacity-100" : "hover:-translate-y-1 hover:shadow-2xl border border-slate-700/50"}`}>
                        
                        {/* Imagem de Fundo */}
                        <div className="absolute inset-0">
                            <img src={`/covers/${trilogy.image}`} alt={trilogy.title} className={`w-full h-full object-cover transition-all duration-500 ${trilogy.watched ? "grayscale brightness-50 contrast-125" : "opacity-70 group-hover:opacity-50"}`} onError={(e) => e.target.src = 'https://via.placeholder.com/400x600/1a1a2e/ffffff?text=Capa'} />
                            <div className={`absolute inset-0 bg-gradient-to-t ${trilogy.watched ? "from-black/90 via-black/40" : "from-slate-900/95 via-slate-900/80"} to-transparent`}></div>
                        </div>

                        {/* Conteúdo do Card */}
                        <div className="relative p-4 h-full flex flex-col justify-between min-h-[300px]">
                            <div className="flex justify-between items-start z-10">
                                <div className="flex flex-col gap-1 cursor-pointer select-none" onClick={() => updateTrilogy(trilogy.id, 'watched', !trilogy.watched)}>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${trilogy.watched ? "bg-gray-500 text-white" : "bg-black/50 text-gray-400 border border-gray-600 hover:border-white"}`}>{trilogy.watched ? <CheckCircle size={14} /> : <Circle size={14} />}</div>
                                        {/* Contador de Progresso */}
                                        <span className="text-xs font-bold text-gray-400 bg-black/50 px-2 py-0.5 rounded-md border border-white/10">
                                            {trilogy.movies ? trilogy.movies.filter(m => m.watched).length : 0}/{trilogy.movies ? trilogy.movies.length : 0}
                                        </span>
                                    </div>
                                    <h2 className={`text-xl font-black leading-tight drop-shadow-lg mt-1 transition-all ${trilogy.watched ? "line-through text-gray-500 decoration-2 decoration-gray-500/50" : "text-white"}`}>{trilogy.title}</h2>
                                </div>
                            </div>
                            
                            {/* Rodapé do Card */}
                            {trilogy.watched ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 animate-fade-in z-20">
                                    <div className="flex gap-4">
                                        <DecimalRating label="Eu" value={trilogy.my_rate} onChange={(val) => updateTrilogy(trilogy.id, 'my_rate', val)} color={{ text: "text-blue-300", border: "border-blue-500/30", ring: "focus-within:ring-blue-500/50", fill: "text-blue-400" }} />
                                        <DecimalRating label="Ela" value={trilogy.her_rate} onChange={(val) => updateTrilogy(trilogy.id, 'her_rate', val)} color={{ text: "text-pink-300", border: "border-pink-500/30", ring: "focus-within:ring-pink-500/50", fill: "text-pink-400" }} />
                                    </div>
                                    <span className="text-gray-500 text-xs font-bold uppercase tracking-widest border border-gray-600 px-2 py-1 rounded">Visto</span>
                                </div>
                            ) : (
                                <div className="mt-auto pt-4 flex items-center justify-between opacity-100 transition-opacity">
                                    <button onClick={() => setSelectedTrilogy(trilogy)} className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-2 rounded-lg text-sm font-medium backdrop-blur-sm transition-all border border-white/5 hover:border-white/20 w-full justify-center"><Maximize2 size={14} /> Detalhes</button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                </div>
            )}
        </div>
      </div>
      
      {/* Camada de Modais */}
      <MovieModal trilogy={selectedTrilogy} onClose={() => setSelectedTrilogy(null)} onUpdate={updateTrilogy} onDelete={handleDelete} />
      <AddTrilogyModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={handleAdd} />
    </>
  );
};

/**
 * Tela Secundária: Sorteador
 * Seleciona aleatoriamente um filme pendente da lista.
 */
const Sorter = ({ trilogies, loading }) => {
  const [winner, setWinner] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  
  // Filtra apenas o que não foi assistido
  const optionsToSort = trilogies.filter(t => !t.watched);

  const handleSort = () => {
    if (optionsToSort.length === 0) return;
    setIsSpinning(true); setWinner(null);
    let count = 0;
    
    // Animação de roleta
    const interval = setInterval(() => {
        const randomPreview = optionsToSort[Math.floor(Math.random() * optionsToSort.length)];
        setWinner(randomPreview); count++;
        if(count > 10) { clearInterval(interval); const finalWinner = optionsToSort[Math.floor(Math.random() * optionsToSort.length)]; setWinner(finalWinner); setIsSpinning(false); }
    }, 150);
  };

  return (
    <div className="flex flex-col h-full w-full items-center justify-center animate-fade-in pb-10">
      <div className="relative h-[55vh] aspect-[2/3] bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border-2 border-slate-700/50 mb-6 group">
        {winner ? (
            <>
            <img src={`/covers/${winner.image}`} alt={winner.title} className={`w-full h-full object-cover transition-all duration-700 ${isSpinning ? 'blur-md scale-110 opacity-50' : ''}`} onError={(e) => e.target.src = 'https://via.placeholder.com/400x600/1a1a2e/ffffff?text=Sem+Capa'}/>
            <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent flex flex-col items-center justify-end p-6 text-center transition-all duration-500 ${isSpinning ? 'opacity-0' : 'opacity-100'}`}>
                 {!isSpinning && (<div className="animate-bounce mb-4"><Trophy className="text-yellow-500 drop-shadow-glow" size={60} fill="currentColor" /></div>)}
                <p className="text-yellow-500 uppercase tracking-[0.3em] text-xs font-bold mb-2 drop-shadow-lg">A escolha da noite</p>
                <h1 className="text-3xl md:text-4xl font-black text-white drop-shadow-2xl leading-tight mb-2">{winner.title}</h1>
            </div>
            </>
        ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 p-10 text-center bg-slate-900/50">
                <Film size={60} className="mb-4 opacity-30" />
                <p className="text-xl font-light">Sua próxima sessão de cinema começa aqui.</p>
                <p className="text-sm mt-4 opacity-50">{optionsToSort.length} opções disponíveis.</p>
            </div>
        )}
        <div className="absolute inset-0 border-[3px] border-purple-500/20 rounded-3xl pointer-events-none group-hover:border-purple-500/40 transition-colors"></div>
      </div>
      <button onClick={handleSort} disabled={optionsToSort.length === 0 || isSpinning} className={`relative group h-[60px] w-[55vh] max-w-md rounded-2xl font-black tracking-[0.2em] text-lg text-white shadow-2xl transform transition-all active:scale-95 overflow-hidden ${optionsToSort.length === 0 ? "bg-slate-800 cursor-not-allowed text-gray-500" : ""}`}>
        <div className={`absolute inset-0 bg-gradient-to-r from-purple-800 via-red-700 to-purple-900 transition-all duration-300 group-hover:scale-110 ${optionsToSort.length === 0 ? 'hidden' : ''}`}></div>
        <span className="relative flex items-center justify-center gap-3 drop-shadow-lg">{isSpinning ? <Loader2 className="animate-spin" /> : <Dices size={24}/>}{isSpinning ? "SORTEANDO..." : "SORTEAR FILME"}</span>
      </button>
       {optionsToSort.length === 0 && !loading && <p className="text-red-400 mt-4 text-sm font-medium">Vocês já assistiram tudo!</p>}
    </div>
  );
};

// ==========================================
// APP ROOT
// ==========================================

export default function App() {
  const [activeTab, setActiveTab] = useState('trilogies');
  const [trilogies, setTrilogies] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "http://localhost:3000/trilogies";

  /**
   * Busca inicial de dados do JSON Server
   */
  const fetchTrilogies = async () => {
    setLoading(true);
    try { const res = await fetch(API_URL); const data = await res.json(); setTrilogies(data); } 
    catch (error) { console.error("Erro ao conectar:", error); } finally { setLoading(false); }
  };

  useEffect(() => { fetchTrilogies(); }, []);

  return (
    // Container Principal: Fullscreen sem scroll na janela
    <div className="h-screen w-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0d0d1a] to-black flex flex-col items-center py-6 px-4 font-sans text-gray-200 overflow-hidden">
      
      {/* Header Fixo */}
      <h1 className="shrink-0 text-center text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-yellow-300 mb-6 drop-shadow-lg">CINE CASAL 🎬</h1>
      
      {/* Navegação Fixa */}
      <div className="shrink-0 bg-black/40 p-1.5 rounded-2xl shadow-2xl border border-white/5 backdrop-blur-xl flex mb-6 w-full max-w-md mx-auto">
          <button onClick={() => setActiveTab('trilogies')} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${activeTab === 'trilogies' ? "bg-gradient-to-r from-purple-900/50 to-blue-900/50 text-white shadow-inner border border-white/10" : "text-gray-500 hover:text-gray-300 hover:bg-white/5"}`}><Film size={18} /> COLEÇÃO</button>
          <button onClick={() => setActiveTab('sorter')} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${activeTab === 'sorter' ? "bg-gradient-to-r from-red-900/50 to-purple-900/50 text-white shadow-inner border border-white/10" : "text-gray-500 hover:text-gray-300 hover:bg-white/5"}`}><Dices size={18} /> SORTEIO</button>
      </div>
      
      {/* Área de Conteúdo Dinâmico */}
      <div className="flex-1 w-full flex flex-col overflow-hidden">
          {activeTab === 'trilogies' ? <TrilogyList trilogies={trilogies} setTrilogies={setTrilogies} fetchTrilogies={fetchTrilogies} loading={loading} /> : <Sorter trilogies={trilogies} loading={loading} />}
      </div>
    </div>
  );
}