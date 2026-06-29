import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { amizadesService } from '../services/amizadesService';
import { profilesService } from '../services/profilesService';
import { Link } from 'react-router-dom';
import BackToDashboardButton from '../components/BackToDashboardButton';

export default function Friends() {
  const { user } = useAuth();
  
  const [activeTab, setActiveTab] = useState('amigos'); // 'amigos', 'busca', 'solicitacoes'
  
  const [amigos, setAmigos] = useState([]);
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [buscaTermo, setBuscaTermo] = useState('');
  const [resultadosBusca, setResultadosBusca] = useState([]);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchAmigos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await amizadesService.getFriends(user.id);
      setAmigos(data);
    } catch (err) {
      setError('Erro ao carregar amigos: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  const fetchSolicitacoes = useCallback(async () => {
    try {
      const data = await amizadesService.getPendingRequests(user.id);
      setSolicitacoes(data);
    } catch (err) {
      console.error('Erro ao buscar solicitações', err);
    }
  }, [user.id]);

  useEffect(() => {
    fetchAmigos();
    fetchSolicitacoes();
  }, [fetchAmigos, fetchSolicitacoes]);

  const handleBuscar = async (e) => {
    e.preventDefault();
    if (!buscaTermo.trim()) return;
    
    try {
      setLoading(true);
      const data = await profilesService.searchProfilesByUsername(buscaTermo, user.id);
      setResultadosBusca(data);
    } catch (err) {
      setError('Erro na busca: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAdicionarAmigo = async (destinatarioId) => {
    try {
      await amizadesService.sendFriendRequest(user.id, destinatarioId);
      alert('Solicitação enviada!');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAceitar = async (amizadeId) => {
    try {
      await amizadesService.acceptRequest(amizadeId, user.id);
      await fetchAmigos();
      await fetchSolicitacoes();
    } catch (err) {
      alert('Erro ao aceitar: ' + err.message);
    }
  };

  const handleRecusar = async (amizadeId) => {
    try {
      await amizadesService.rejectRequest(amizadeId, user.id);
      await fetchSolicitacoes();
    } catch (err) {
      alert('Erro ao recusar: ' + err.message);
    }
  };

  const handleRemoverAmigo = async (amizadeId) => {
    if (!window.confirm('Remover este amigo?')) return;
    try {
      await amizadesService.removeFriend(amizadeId, user.id);
      await fetchAmigos();
    } catch (err) {
      alert('Erro ao remover: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-6">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="glass-card p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-theme-text flex items-center gap-2">
              👥 Social
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Conecte-se com outros leitores.</p>
          </div>
          <BackToDashboardButton />
        </div>

        {/* Abas */}
        <div className="flex bg-slate-200 dark:bg-slate-800 rounded-lg p-1 gap-1 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('amigos')}
            className={`flex-1 py-2 px-4 rounded-md font-medium text-sm transition-colors whitespace-nowrap ${activeTab === 'amigos' ? 'bg-white dark:bg-slate-700 text-primary-600 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700/50'}`}
          >
            Meus Amigos ({amigos.length})
          </button>
          <button 
            onClick={() => setActiveTab('solicitacoes')}
            className={`flex-1 py-2 px-4 rounded-md font-medium text-sm transition-colors whitespace-nowrap ${activeTab === 'solicitacoes' ? 'bg-white dark:bg-slate-700 text-primary-600 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700/50'}`}
          >
            Solicitações {solicitacoes.length > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full ml-2">{solicitacoes.length}</span>}
          </button>
          <button 
            onClick={() => setActiveTab('busca')}
            className={`flex-1 py-2 px-4 rounded-md font-medium text-sm transition-colors whitespace-nowrap ${activeTab === 'busca' ? 'bg-white dark:bg-slate-700 text-primary-600 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700/50'}`}
          >
            Buscar Leitores
          </button>
        </div>

        {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg">{error}</div>}

        {/* Aba: Meus Amigos */}
        {activeTab === 'amigos' && (
          <div className="space-y-4">
            {loading ? <p className="text-center py-4">Carregando...</p> : 
             amigos.length === 0 ? (
               <div className="glass-card p-8 text-center text-slate-500">
                 Você ainda não adicionou nenhum amigo. Vá para a aba "Buscar Leitores"!
               </div>
             ) : (
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {amigos.map(rel => (
                   <div key={rel.amizade_id} className="glass-card p-4 flex flex-col justify-between gap-4 relative group">
                     <div className="flex items-center gap-3 overflow-hidden">
                       <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex-shrink-0 flex items-center justify-center text-primary-600 font-bold overflow-hidden border-2 border-primary-500/20">
                         {rel.amigo?.foto_perfil ? (
                           <img src={rel.amigo.foto_perfil} alt={rel.amigo.nome} className="w-full h-full object-cover" />
                         ) : (
                           (rel.amigo?.nome || '?').charAt(0).toUpperCase()
                         )}
                       </div>
                       <div className="overflow-hidden">
                         <h3 className="font-bold text-theme-text truncate">{rel.amigo?.nome}</h3>
                         <p className="text-sm text-slate-500 truncate">@{rel.amigo?.username}</p>
                       </div>
                     </div>
                     <div className="flex gap-2 w-full mt-2">
                       <Link to={`/perfil-publico/${rel.amigo?.id}`} className="flex-1 text-center px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 rounded-lg text-sm font-semibold transition-colors">
                         Ver Perfil
                       </Link>
                       <button onClick={() => handleRemoverAmigo(rel.amizade_id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors" title="Remover amigo">
                         Remover
                       </button>
                     </div>
                   </div>
                 ))}
               </div>
             )
            }
          </div>
        )}

        {/* Aba: Solicitações */}
        {activeTab === 'solicitacoes' && (
          <div className="space-y-4">
            {solicitacoes.length === 0 ? (
               <div className="glass-card p-8 text-center text-slate-500">
                 Nenhuma solicitação pendente no momento.
               </div>
             ) : (
               <div className="space-y-4">
                 {solicitacoes.map(req => (
                   <div key={req.id} className="glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                     <div className="flex items-center gap-3">
                       <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center text-primary-600 font-bold overflow-hidden border-2 border-primary-500/20">
                         {req.solicitante?.foto_perfil ? (
                           <img src={req.solicitante.foto_perfil} alt={req.solicitante.nome} className="w-full h-full object-cover" />
                         ) : (
                           (req.solicitante?.nome || '?').charAt(0).toUpperCase()
                         )}
                       </div>
                       <div>
                         <h3 className="font-bold text-theme-text">{req.solicitante?.nome}</h3>
                         <p className="text-sm text-slate-500">@{req.solicitante?.username}</p>
                       </div>
                     </div>
                     <div className="flex gap-2 w-full sm:w-auto">
                       <Link to={`/perfil-publico/${req.solicitante?.id}`} className="flex-1 sm:flex-none text-center px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 rounded-lg text-sm font-semibold transition-colors">
                         Ver Perfil
                       </Link>
                       <button onClick={() => handleAceitar(req.id)} className="flex-1 sm:flex-none px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors">
                         Aceitar
                       </button>
                       <button onClick={() => handleRecusar(req.id)} className="flex-1 sm:flex-none px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-theme-text rounded-lg font-medium transition-colors">
                         Recusar
                       </button>
                     </div>
                   </div>
                 ))}
               </div>
             )
            }
          </div>
        )}

        {/* Aba: Busca */}
        {activeTab === 'busca' && (
          <div className="space-y-6">
            <form onSubmit={handleBuscar} className="flex gap-2">
              <input
                type="text"
                value={buscaTermo}
                onChange={(e) => setBuscaTermo(e.target.value)}
                placeholder="Buscar por @username..."
                className="theme-input flex-1"
              />
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Buscando...' : '🔍 Buscar'}
              </button>
            </form>

            <div className="space-y-4">
              {resultadosBusca.length === 0 && !loading && buscaTermo !== '' && (
                <div className="text-center p-4 text-slate-500">Nenhum usuário encontrado.</div>
              )}
              {resultadosBusca.map(perfil => (
                <div key={perfil.id} className="glass-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3 overflow-hidden w-full sm:w-auto">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex-shrink-0 flex items-center justify-center text-primary-600 font-bold overflow-hidden border-2 border-primary-500/20">
                      {perfil.foto_perfil ? (
                        <img src={perfil.foto_perfil} alt={perfil.nome} className="w-full h-full object-cover" />
                      ) : (
                        (perfil.nome || '?').charAt(0).toUpperCase()
                      )}
                    </div>
                    <div className="overflow-hidden">
                      <h3 className="font-bold text-theme-text truncate">{perfil.nome}</h3>
                      <p className="text-sm text-slate-500 truncate">@{perfil.username}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Link to={`/perfil-publico/${perfil.id}`} className="flex-1 text-center px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 rounded-lg text-sm font-semibold transition-colors">
                      Ver Perfil
                    </Link>
                    <button onClick={() => handleAdicionarAmigo(perfil.id)} className="flex-1 px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300 rounded-lg text-sm font-semibold transition-colors">
                      + Adicionar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
