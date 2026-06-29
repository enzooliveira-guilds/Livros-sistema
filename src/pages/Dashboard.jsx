import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { livrosService } from '../services/livrosService';
import { profilesService } from '../services/profilesService';
import { metasService } from '../services/metasService';
import BookCard from '../components/BookCard';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [livros, setLivros] = useState([]);
  const [perfil, setPerfil] = useState(null);
  const [metas, setMetas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        const [livrosData, perfilData, metasData] = await Promise.all([
          livrosService.getLivros(user.id),
          profilesService.getProfile(user.id, user.email),
          metasService.getMetas(user.id)
        ]);

        setLivros(livrosData);
        setPerfil(perfilData);
        setMetas(metasData);
      } catch (err) {
        console.error('Erro ao buscar dados do dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [user.id, user.email]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleReadBook = async (book) => {
    try {
      await livrosService.updateUltimaLeitura(book.id, user.id);
      // Atualizar o estado local imediatamente para refletir a nova ordem
      setLivros(prev => prev.map(l => 
        l.id === book.id 
          ? { ...l, ultima_leitura_at: new Date().toISOString() } 
          : l
      ));
    } catch (err) {
      console.error('Erro ao atualizar data de leitura:', err);
    }
  };

  // Estatísticas Derivadas
  const stats = useMemo(() => {
    const totalLivros = livros.length;
    const concluidos = livros.filter(l => l.status === 'Concluído').length;
    const lendo = livros.filter(l => l.status === 'Lendo').length;
    const favoritos = livros.filter(l => l.favorito).length;
    const paginasLidas = livros.reduce((acc, curr) => acc + (curr.paginas_lidas || 0), 0);
    
    // Meta do Ano Atual
    const anoAtual = new Date().getFullYear();
    const metaAtual = metas.find(m => m.ano === anoAtual);
    const metaLivrosAno = metaAtual ? metaAtual.meta_livros : (perfil?.meta_leitura_anual || 0);
    const concluidosNoAno = concluidos;
    
    const metaConcluidaPerc = metaLivrosAno > 0 
      ? Math.min(Math.round((concluidosNoAno / metaLivrosAno) * 100), 100) 
      : 0;

    return {
      totalLivros,
      concluidos,
      lendo,
      favoritos,
      paginasLidas,
      metaLivrosAno,
      concluidosNoAno,
      metaConcluidaPerc
    };
  }, [livros, perfil, metas]);

  const sortBooksByRecent = (books) => {
    return books.sort((a, b) => {
      const dateA = a.ultima_leitura_at ? new Date(a.ultima_leitura_at).getTime() : 0;
      const dateB = b.ultima_leitura_at ? new Date(b.ultima_leitura_at).getTime() : 0;
      
      if (dateA !== dateB) {
        return dateB - dateA;
      }
      
      // Fallback para created_at
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  };

  const livrosLendo = sortBooksByRecent(livros.filter(l => l.status === 'Lendo')).slice(0, 4);
  const livrosFavoritos = sortBooksByRecent(livros.filter(l => l.favorito)).slice(0, 4);

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-8">
      
      {/* Cabeçalho */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-theme-text">
            Olá, {perfil?.nome || user.email.split('@')[0]}! 👋
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Pronto para continuar sua jornada literária?
          </p>
        </div>
        <button onClick={handleLogout} className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors font-medium shadow-sm">
          Sair
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500">Carregando seu universo literário...</div>
      ) : (
        <div className="max-w-7xl mx-auto space-y-12 pb-20">
          
          {/* Navegação Rápida */}
          <div className="flex flex-wrap gap-4">
            <Link to="/meus-livros" className="btn-primary inline-flex items-center gap-2 shadow-lg shadow-primary-500/30 hover:scale-105 transition-transform">
              📚 Meus Livros
            </Link>
            <Link to="/importar-livros" className="px-5 py-2.5 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-xl hover:bg-white dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-2 font-medium shadow-sm">
              📥 Importar CSV
            </Link>
            <Link to="/perfil" className="px-5 py-2.5 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-xl hover:bg-white dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-2 font-medium shadow-sm">
              👤 Meu Perfil
            </Link>
            <Link to="/metas" className="px-5 py-2.5 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-xl hover:bg-white dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-2 font-medium shadow-sm">
              🎯 Metas
            </Link>
            <Link to="/amigos" className="px-5 py-2.5 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-xl hover:bg-white dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-2 font-medium shadow-sm">
              👥 Social
            </Link>
            <Link to="/temas" className="px-5 py-2.5 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white rounded-xl hover:bg-white dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-2 font-medium shadow-sm">
              🎨 Temas
            </Link>
          </div>

          {/* Cards Estatísticos (Visão Geral) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <StatCard title="Total de Livros" value={stats.totalLivros} icon="📚" color="bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400" />
            <StatCard title="Concluídos" value={stats.concluidos} icon="✅" color="bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400" />
            <StatCard title="Em Andamento" value={stats.lendo} icon="📖" color="bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400" />
            <StatCard title="Favoritos" value={stats.favoritos} icon="⭐" color="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400" />
            <StatCard title="Páginas Lidas" value={stats.paginasLidas} icon="📑" color="bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400" />
            
            {/* Card de Meta Especial */}
            <div className="glass-card p-4 flex flex-col justify-center items-center text-center col-span-2 md:col-span-1 lg:col-span-1 relative overflow-hidden group border-primary-500/30">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <h3 className="text-theme-muted text-xs font-semibold uppercase tracking-wider mb-2 z-10">Meta do Ano</h3>
              <div className="text-2xl font-black text-primary-600 dark:text-primary-400 z-10 mb-2">
                {stats.metaConcluidaPerc}%
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 z-10">
                <div 
                  className="bg-primary-500 h-1.5 rounded-full transition-all duration-1000" 
                  style={{ width: `${stats.metaConcluidaPerc}%` }}
                />
              </div>
              <span className="text-xs text-slate-500 mt-2 z-10">{stats.concluidosNoAno} de {stats.metaLivrosAno} livros</span>
            </div>
          </div>

          {/* Continue Lendo */}
          {livrosLendo.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-2xl font-bold text-theme-text flex items-center gap-2">
                  <span>📖</span> Continue Lendo
                </h2>
                <Link to="/meus-livros" className="text-sm text-primary-600 hover:underline">Ver todos</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {livrosLendo.map(book => (
                  <BookCard 
                    key={book.id} 
                    book={book} 
                    showSelection={false} 
                    showReadButton={true} 
                    onRead={handleReadBook}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Favoritos */}
          {livrosFavoritos.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-2xl font-bold text-theme-text flex items-center gap-2">
                  <span>⭐</span> Seus Favoritos
                </h2>
                <Link to="/meus-livros" className="text-sm text-primary-600 hover:underline">Ver todos</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {livrosFavoritos.map(book => (
                  <BookCard 
                    key={book.id} 
                    book={book} 
                    showSelection={false} 
                    showReadButton={true}
                    onRead={handleReadBook}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Empty States se não tiver nada */}
          {livros.length === 0 && (
            <div className="glass-card p-12 text-center space-y-4">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-bold text-theme-text">Sua biblioteca está vazia</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                Comece adicionando seu primeiro livro manualmente ou importe a sua coleção via CSV.
              </p>
              <div className="pt-4 flex justify-center gap-4">
                <Link to="/meus-livros" className="btn-primary">Adicionar Livro</Link>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="glass-card p-4 flex flex-col justify-center items-center text-center hover:scale-105 transition-transform duration-300">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg mb-3 ${color}`}>
        {icon}
      </div>
      <div className="text-2xl font-black text-theme-text leading-none mb-1">
        {value}
      </div>
      <div className="text-theme-muted text-xs font-semibold uppercase tracking-wider">
        {title}
      </div>
    </div>
  );
}
