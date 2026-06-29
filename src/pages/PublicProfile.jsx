import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { profilesService } from '../services/profilesService';
import { livrosService } from '../services/livrosService';
import { metasService } from '../services/metasService';
import { getEloLiterario } from '../utils/elos';
import { 
  ArrowLeft, 
  BookOpen, 
  CheckCircle2, 
  Library, 
  Target, 
  Trophy, 
  Medal,
  ChevronRight
} from 'lucide-react';
import BackToDashboardButton from '../components/BackToDashboardButton';

export default function PublicProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [perfil, setPerfil] = useState(null);
  const [livros, setLivros] = useState([]);
  const [metas, setMetas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPublicData = async () => {
      try {
        setLoading(true);
        // Em um cenário real com milhões de acessos, poderíamos ter uma RPC ou View, 
        // mas aqui vamos buscar diretamente as tabelas se o RLS estiver liberado para leitura
        const [perfilData, livrosData, metasData] = await Promise.all([
          profilesService.getProfile(id),
          livrosService.getLivros(id),
          metasService.getMetas(id)
        ]);

        if (!perfilData) {
          throw new Error('Perfil não encontrado');
        }

        setPerfil(perfilData);
        setLivros(livrosData || []);
        setMetas(metasData || []);
      } catch (err) {
        setError(err.message || 'Erro ao carregar o perfil público.');
      } finally {
        setLoading(false);
      }
    };

    fetchPublicData();
  }, [id]);

  const stats = useMemo(() => {
    if (!perfil) return null;

    const concluidos = livros.filter(l => l.status === 'Concluído').length;
    const paginasLidas = livros.reduce((acc, curr) => acc + (curr.paginas_lidas || 0), 0);
    
    // Meta do Ano Atual
    const anoAtual = new Date().getFullYear();
    const metaAtual = metas.find(m => m.ano === anoAtual);
    const metaLivrosAno = metaAtual ? metaAtual.meta_livros : (perfil.meta_leitura_anual || 0);
    const concluidosNoAno = metaAtual ? metaAtual.livros_concluidos : 0;
    
    const metaConcluidaPerc = metaLivrosAno > 0 
      ? Math.min(Math.round((concluidosNoAno / metaLivrosAno) * 100), 100) 
      : 0;

    const elo = getEloLiterario(concluidos);

    return {
      totalLivros: livros.length,
      concluidos,
      paginasLidas,
      metaLivrosAno,
      concluidosNoAno,
      metaConcluidaPerc,
      elo
    };
  }, [livros, perfil, metas]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-primary-600 animate-pulse font-medium text-lg">Carregando perfil...</div>
      </div>
    );
  }

  if (error || !perfil) {
    return (
      <div className="min-h-screen p-8 flex flex-col items-center justify-center space-y-4">
        <div className="glass-card p-8 max-w-md w-full text-center space-y-4">
          <div className="text-4xl">🕵️</div>
          <h2 className="text-xl font-bold text-theme-text">Perfil não acessível</h2>
          <p className="text-slate-500">{error}</p>
          <div className="mt-4 flex justify-center w-full">
            <BackToDashboardButton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div className="flex justify-start">
          <BackToDashboardButton />
        </div>

        {/* Cabeçalho do Perfil Público */}
        <div className="glass-card p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-primary-100 dark:bg-primary-900 border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden flex-shrink-0 z-10 flex items-center justify-center text-primary-500 font-black text-5xl">
            {perfil.foto_perfil ? (
              <img src={perfil.foto_perfil} alt={perfil.nome} className="w-full h-full object-cover" />
            ) : (
              (perfil.nome || '?').charAt(0).toUpperCase()
            )}
          </div>
          
          <div className="flex-1 text-center md:text-left z-10 space-y-2">
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
              {perfil.nome}
            </h1>
            <p className="text-primary-600 dark:text-primary-400 font-medium text-lg">
              @{perfil.username}
            </p>
            {perfil.bio && (
              <p className="text-slate-600 dark:text-slate-400 max-w-xl mt-2 line-clamp-3">
                "{perfil.bio}"
              </p>
            )}
            
            <div className="mt-4 inline-flex">
              <span className={`px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 shadow-sm ${stats.elo.cor}`}>
                <Trophy size={16} /> {stats.elo.nome}
              </span>
            </div>
          </div>
        </div>

        {/* Grid de Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Elo Literário e Progresso */}
          <div className="glass-card p-6 space-y-6 md:col-span-2 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 z-10 relative">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 flex items-center justify-center text-primary-600 dark:text-primary-300">
                  <Medal size={32} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Elo Literário</h3>
                  <div className="text-2xl font-bold text-theme-text">
                    {stats.elo.nome}
                  </div>
                </div>
              </div>

              {stats.elo.proximo ? (
                <div className="flex-1 w-full max-w-md space-y-2">
                  <div className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-400">
                    <span>{stats.concluidos} lidos</span>
                    <span className="flex items-center gap-1">Próximo: {stats.elo.proximo} <ChevronRight size={16}/></span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-1000" 
                      style={{ width: `${Math.min((stats.concluidos / (stats.concluidos + stats.elo.faltam)) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-right text-slate-500">
                    Faltam <strong className="text-primary-600">{stats.elo.faltam}</strong> livros para o próximo elo.
                  </p>
                </div>
              ) : (
                <div className="flex-1 text-center md:text-right">
                  <span className="text-yellow-600 font-bold">Nível Máximo Alcançado! 🎉</span>
                </div>
              )}
            </div>
          </div>

          <StatCard title="Livros Concluídos" value={stats.concluidos} icon={<CheckCircle2 size={24} />} color="bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400" />
          <StatCard title="Total de Páginas" value={stats.paginasLidas} icon={<BookOpen size={24} />} color="bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400" />
          <StatCard title="Tamanho do Acervo" value={stats.totalLivros} icon={<Library size={24} />} color="bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400" />
          
          {/* Card de Meta Anual */}
          <div className="glass-card p-6 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400 flex items-center justify-center">
                <Target size={20} />
              </div>
              <h3 className="font-semibold text-slate-700 dark:text-slate-300">Meta Anual (2026)</h3>
            </div>
            
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-black text-slate-800 dark:text-white">{stats.metaConcluidaPerc}%</span>
              <span className="text-sm text-slate-500 mb-1">concluída</span>
            </div>
            
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-2">
              <div 
                className="bg-orange-500 h-2 rounded-full transition-all duration-1000" 
                style={{ width: `${stats.metaConcluidaPerc}%` }}
              />
            </div>
            <p className="text-xs text-slate-500">
              {stats.concluidosNoAno} de {stats.metaLivrosAno} livros
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="glass-card p-6 flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <div className="text-3xl font-black text-theme-text leading-none mb-1">
          {value}
        </div>
        <div className="text-theme-muted text-sm font-semibold">
          {title}
        </div>
      </div>
    </div>
  );
}
