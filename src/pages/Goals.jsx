import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { metasService } from '../services/metasService';
import { livrosService } from '../services/livrosService';
import { Link } from 'react-router-dom';
import BackToDashboardButton from '../components/BackToDashboardButton';

export default function Goals() {
  const { user } = useAuth();
  const [metas, setMetas] = useState([]);
  const [estatisticasGlobais, setEstatisticasGlobais] = useState({ concluidos: 0, paginas: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMeta, setEditingMeta] = useState(null);
  
  // Form states
  const [ano, setAno] = useState(new Date().getFullYear());
  const [metaLivros, setMetaLivros] = useState(12);
  const [metaPaginas, setMetaPaginas] = useState(3600);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [metasData, livrosData] = await Promise.all([
        metasService.getMetas(user.id),
        livrosService.getLivros(user.id)
      ]);
      
      const concluidos = livrosData.filter(l => l.status === 'Concluído').length;
      const paginas = livrosData.reduce((acc, curr) => acc + (curr.paginas_lidas || 0), 0);
      
      setMetas(metasData);
      setEstatisticasGlobais({ concluidos, paginas });
    } catch (err) {
      setError('Erro ao carregar dados: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const openModal = (meta = null) => {
    if (meta) {
      setEditingMeta(meta);
      setAno(meta.ano);
      setMetaLivros(meta.meta_livros);
      setMetaPaginas(meta.meta_paginas);
    } else {
      setEditingMeta(null);
      setAno(new Date().getFullYear());
      setMetaLivros(12);
      setMetaPaginas(3600);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMeta(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const metaData = {
        usuario_id: user.id,
        ano: parseInt(ano),
        meta_livros: parseInt(metaLivros),
        meta_paginas: parseInt(metaPaginas)
        // livros_concluidos e paginas_lidas não são mais enviados (calculados dinamicamente)
      };

      if (editingMeta) {
        await metasService.updateMeta(editingMeta.id, user.id, metaData);
      } else {
        // Verificar se já existe meta para este ano (opcionalmente)
        const existe = metas.find(m => m.ano === parseInt(ano));
        if (existe) {
          alert('Já existe uma meta para este ano. Edite a existente.');
          return;
        }
        await metasService.addMeta(metaData);
      }
      
      await fetchData();
      closeModal();
    } catch (err) {
      alert('Erro ao salvar meta: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta meta?')) return;
    try {
      await metasService.deleteMeta(id, user.id);
      setMetas(metas.filter(m => m.id !== id));
    } catch (err) {
      alert('Erro ao excluir: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="glass-card p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-3xl font-bold text-theme-text">Metas de Leitura</h1>
          <div className="flex gap-3">
            <BackToDashboardButton />
            <button onClick={() => openModal()} className="btn-primary">
              + Nova Meta
            </button>
          </div>
        </div>

        {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg">{error}</div>}
        {loading && !error && <div className="text-center p-8 text-slate-500">Carregando metas...</div>}

        {/* Metas Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metas.length > 0 ? (
              metas.map(meta => {
                const percLivros = meta.meta_livros > 0 
                  ? Math.min(Math.round((estatisticasGlobais.concluidos / meta.meta_livros) * 100), 100) 
                  : 0;
                
                const percPaginas = meta.meta_paginas > 0 
                  ? Math.min(Math.round((estatisticasGlobais.paginas / meta.meta_paginas) * 100), 100) 
                  : 0;

                return (
                  <div key={meta.id} className="glass-card p-6 space-y-6 relative group hover:shadow-2xl transition-all duration-300">
                    
                    <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-700 pb-4">
                      <div>
                        <h2 className="text-4xl font-black text-primary-600 dark:text-primary-400">{meta.ano}</h2>
                        <p className="text-slate-500 text-sm mt-1">Sua jornada literária</p>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openModal(meta)} className="p-2 text-blue-600 bg-blue-50 dark:bg-blue-900/30 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50" title="Editar">✏️</button>
                        <button onClick={() => handleDelete(meta.id)} className="p-2 text-red-600 bg-red-50 dark:bg-red-900/30 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50" title="Excluir">🗑️</button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Meta de Livros */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">📚 Livros</span>
                          <span className="text-slate-500 font-medium">
                            {estatisticasGlobais.concluidos} / {meta.meta_livros} ({percLivros}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-1000 ease-out" 
                            style={{ width: `${percLivros}%` }}
                          />
                        </div>
                      </div>

                      {/* Meta de Páginas */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">📄 Páginas</span>
                          <span className="text-slate-500 font-medium">
                            {estatisticasGlobais.paginas} / {meta.meta_paginas} ({percPaginas}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-emerald-400 to-green-600 h-3 rounded-full transition-all duration-1000 ease-out" 
                            style={{ width: `${percPaginas}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    
                  </div>
                );
              })
            ) : (
              <div className="col-span-full text-center p-12 glass-card text-slate-500">
                Você ainda não definiu nenhuma meta de leitura. Clique em "+ Nova Meta" para começar!
              </div>
            )}
          </div>
        )}

      </div>

      {/* Modal de Criação/Edição */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card max-w-md w-full p-6 animate-fade-in-up relative">
            <h2 className="text-2xl font-bold mb-6 text-theme-text">
              {editingMeta ? `Editar Meta de ${editingMeta.ano}` : 'Nova Meta Anual'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Ano</label>
                <input 
                  type="number" 
                  min="2000"
                  max="2100"
                  value={ano} 
                  onChange={e => setAno(e.target.value)}
                  className="theme-input"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Meta (Livros)</label>
                  <input 
                    type="number" 
                    min="1"
                    value={metaLivros} 
                    onChange={e => setMetaLivros(e.target.value)}
                    className="theme-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Meta (Páginas)</label>
                  <input 
                    type="number" 
                    min="1"
                    value={metaPaginas} 
                    onChange={e => setMetaPaginas(e.target.value)}
                    className="theme-input"
                    required
                  />
                </div>
              </div>

              <div className="bg-theme-bg/50 p-4 rounded-lg border border-theme-border/50 text-sm text-theme-muted mt-2">
                💡 <strong>Dica:</strong> O progresso de livros lidos e páginas concluídas é calculado automaticamente com base na sua biblioteca!
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700 mt-6">
                <button 
                  type="button" 
                  onClick={closeModal}
                  className="px-4 py-2 bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="btn-primary"
                >
                  Salvar Meta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
