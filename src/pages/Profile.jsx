import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { profilesService } from '../services/profilesService';
import { storageService } from '../services/storageService';
import { livrosService } from '../services/livrosService';
import { getEloLiterario, elosList } from '../utils/elos';
import { Medal, ChevronRight, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import BackToDashboardButton from '../components/BackToDashboardButton';

export default function Profile() {
  const { user } = useAuth();
  const { currentThemeId, changeTheme, themes } = useTheme();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    nome: '',
    username: '',
    bio: '',
    foto_perfil: ''
  });
  
  const [avatarFile, setAvatarFile] = useState(null);
  const [livros, setLivros] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const [data, livrosData] = await Promise.all([
          profilesService.getProfile(user.id, user.email),
          livrosService.getLivros(user.id)
        ]);

        setFormData({
          nome: data.nome || '',
          username: data.username || '',
          bio: data.bio || '',
          foto_perfil: data.foto_perfil || ''
        });
        setLivros(livrosData || []);
      } catch (err) {
        setError('Erro ao carregar perfil: ' + err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfile();
  }, [user.id, user.email]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAvatarFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      let finalAvatarUrl = formData.foto_perfil;

      if (avatarFile) {
        // Aproveita o bucket existente
        finalAvatarUrl = await storageService.uploadFile(user.id, avatarFile, 'avatars');
      }

      const updates = {
        nome: formData.nome,
        username: formData.username,
        bio: formData.bio,
        foto_perfil: finalAvatarUrl
      };

      await profilesService.updateProfile(user.id, updates);
      
      setFormData(prev => ({ ...prev, foto_perfil: finalAvatarUrl }));
      setAvatarFile(null);
      setSuccess('Perfil atualizado com sucesso!');
      
      // Limpa a mensagem de sucesso após 3 segundos
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Erro ao atualizar perfil: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const stats = useMemo(() => {
    const concluidos = livros.filter(l => l.status === 'Concluído').length;
    const paginasLidas = livros.reduce((acc, curr) => acc + (curr.paginas_lidas || 0), 0);
    const elo = getEloLiterario(concluidos);
    return { concluidos, paginasLidas, elo };
  }, [livros]);

  if (loading) {
    return <div className="min-h-screen p-8 flex justify-center items-center">Carregando perfil...</div>;
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        
        <div className="glass-card p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-3xl font-bold text-theme-text">Meu Perfil</h1>
          <BackToDashboardButton />
        </div>

        <div className="glass-card p-6 md:p-8">
          {error && (
            <div className="flex justify-center mb-6">
              <div className="bg-theme-card border-l-4 border-red-500 text-theme-text px-6 py-4 rounded-lg shadow-md flex items-center gap-3 w-full md:max-w-md animate-fade-in-up">
                <span className="text-red-500 text-xl">⚠️</span> 
                <span className="font-medium flex-1">{error}</span>
              </div>
            </div>
          )}
          {success && (
            <div className="flex justify-center mb-6">
              <div className="bg-theme-card border-l-4 border-green-500 text-theme-text px-6 py-4 rounded-lg shadow-md flex items-center gap-3 w-full md:max-w-md animate-fade-in-up">
                <span className="text-green-500 text-xl">✅</span> 
                <span className="font-medium flex-1">{success}</span>
              </div>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Seção Avatar */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-200 dark:border-slate-700">
              <div className="relative w-32 h-32 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 border-4 border-white dark:border-slate-800 shadow-lg shrink-0">
                {avatarFile ? (
                  <img src={URL.createObjectURL(avatarFile)} alt="Preview" className="w-full h-full object-cover" />
                ) : formData.foto_perfil ? (
                  <img src={formData.foto_perfil} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl text-slate-400">👤</div>
                )}
              </div>
              <div className="flex-1 space-y-2 text-center sm:text-left">
                <h3 className="font-semibold text-lg">Foto de Perfil</h3>
                <p className="text-sm text-slate-500">Escolha uma imagem para ser seu avatar.</p>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full max-w-xs text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 dark:file:bg-slate-800 dark:file:text-slate-200 cursor-pointer"
                />
              </div>
            </div>

            {/* Informações Básicas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium">Nome Completo</label>
                <input 
                  type="text" 
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  className="theme-input" 
                  placeholder="Seu nome"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-sm font-medium">Username</label>
                <input 
                  type="text" 
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="theme-input" 
                  placeholder="@seunick"
                />
              </div>

              {/* Removido o campo Meta de Leitura Anual */}

              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium">Biografia</label>
                <textarea 
                  name="bio"
                  rows="4"
                  value={formData.bio}
                  onChange={handleChange}
                  className="theme-textarea resize-none" 
                  placeholder="Conte um pouco sobre você e seus gostos literários..."
                ></textarea>
              </div>
            </div>

            {/* Meu Elo Literário */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-4">
              <h3 className="font-semibold text-lg text-theme-text">Meu Elo Literário</h3>
              
              <div className="glass-card p-6 border border-theme-border flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-theme-primary/5 to-theme-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="flex items-center gap-4 z-10">
                  <div className="w-16 h-16 rounded-2xl bg-theme-primary/10 flex items-center justify-center text-theme-primary">
                    <Medal size={32} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-theme-muted uppercase tracking-wider">Elo Atual</h3>
                    <div className={`text-2xl font-bold flex items-center gap-2 ${stats.elo.cor}`}>
                      {stats.elo.nome}
                    </div>
                  </div>
                </div>

                {stats.elo.proximo ? (
                  <div className="flex-1 w-full max-w-md space-y-2 z-10">
                    <div className="flex justify-between text-sm font-medium text-theme-text">
                      <span>{stats.concluidos} lidos</span>
                      <span className="flex items-center gap-1">Próximo: {stats.elo.proximo} <ChevronRight size={16}/></span>
                    </div>
                    <div className="w-full bg-theme-border rounded-full h-3">
                      <div 
                        className="bg-theme-primary h-3 rounded-full transition-all duration-1000" 
                        style={{ width: `${Math.min((stats.concluidos / (stats.concluidos + stats.elo.faltam)) * 100, 100)}%` }}
                      />
                    </div>
                    <p className="text-xs text-right text-theme-muted">
                      Faltam <strong className="text-theme-primary">{stats.elo.faltam}</strong> livros para o próximo elo.
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 text-center md:text-right z-10">
                    <span className="text-yellow-600 font-bold">Nível Máximo Alcançado! 🎉</span>
                  </div>
                )}
              </div>
              
              <div className="mt-4 p-4 rounded-xl bg-theme-bg border border-theme-border/50 text-sm">
                <div className="flex items-center gap-2 font-semibold text-theme-text mb-3">
                  <Info size={16} className="text-theme-primary" />
                  Como funcionam os Elos?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {elosList.map((elo, index) => {
                    const min = index === 0 ? 0 : elosList[index - 1].max + 1;
                    const maxText = elo.max === Infinity ? '+' : elo.max;
                    return (
                      <div key={elo.nome} className="flex items-center justify-between p-2 rounded bg-theme-card border border-theme-border shadow-sm">
                        <span className="font-medium text-theme-text truncate mr-2" title={elo.nome}>{elo.nome}</span>
                        <span className="text-xs text-theme-muted whitespace-nowrap bg-theme-bg px-2 py-1 rounded">
                          {min} a {maxText} lidos
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Configurações de Tema */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-4">
              <h3 className="font-semibold text-lg text-theme-text">Tema Visual</h3>
              <p className="text-sm text-slate-500">Escolha o ambiente literário que mais combina com você.</p>
              
              <div className="flex items-center gap-4">
                <div className="flex-1 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="font-semibold block text-theme-text">{themes.find(t => t.id === currentThemeId)?.nome || 'Padrão'}</span>
                    <span className="text-xs text-slate-500">{themes.find(t => t.id === currentThemeId)?.genero || 'Padrão'}</span>
                  </div>
                  <Link to="/temas" className="btn-secondary whitespace-nowrap">
                    Alterar Tema
                  </Link>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 flex justify-end">
              <button 
                type="submit" 
                disabled={saving}
                className="btn-primary w-full md:w-auto disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {saving ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Salvando...
                  </>
                ) : (
                  'Salvar Alterações'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
