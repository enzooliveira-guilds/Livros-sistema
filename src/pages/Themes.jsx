import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { Palette, CheckCircle2, RefreshCcw, Sun, Moon, Monitor } from 'lucide-react';
import BackToDashboardButton from '../components/BackToDashboardButton';

export default function Themes() {
  const { currentThemeId, changeTheme, themes, appearance, changeAppearance } = useTheme();

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="glass-card p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-theme-text flex items-center gap-3">
              <Palette className="w-8 h-8 text-theme-primary" />
              Temas Literários
            </h1>
            <p className="text-theme-muted mt-2 max-w-2xl">
              Personalize o BookFlow com atmosferas baseadas em seus gêneros literários favoritos. Cada tema altera as cores, fontes e o humor de toda a aplicação.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button 
              onClick={() => changeTheme('bookflow_default')}
              className="flex items-center gap-2 px-4 py-2 bg-theme-bg/50 hover:bg-theme-bg border border-theme-border text-theme-text rounded-lg transition-colors shadow-sm"
              title="Restaurar padrão"
            >
              <RefreshCcw className="w-4 h-4" />
              Voltar ao Padrão
            </button>
            <BackToDashboardButton />
          </div>
        </div>

        {/* Controle de Aparência */}
        <div className="glass-card p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold text-theme-text flex items-center gap-2">
              Modo de Exibição
            </h2>
            <p className="text-theme-muted mt-1 text-sm max-w-xl">
              Escolha se prefere a versão clara ou escura do seu tema atual, ou deixe o sistema decidir. O modo escuro preserva as cores e identidade visual do tema ativo.
            </p>
          </div>
          
          <div className="flex bg-theme-input p-1 rounded-xl border border-theme-border shadow-inner shrink-0">
            <button
              onClick={() => changeAppearance('claro')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                appearance === 'claro' 
                  ? 'bg-theme-modal text-theme-primary shadow border border-theme-border' 
                  : 'text-theme-muted hover:text-theme-text hover:bg-theme-bg/50'
              }`}
            >
              <Sun className="w-4 h-4" /> Claro
            </button>
            <button
              onClick={() => changeAppearance('escuro')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                appearance === 'escuro' 
                  ? 'bg-theme-modal text-theme-primary shadow border border-theme-border' 
                  : 'text-theme-muted hover:text-theme-text hover:bg-theme-bg/50'
              }`}
            >
              <Moon className="w-4 h-4" /> Escuro
            </button>
            <button
              onClick={() => changeAppearance('sistema')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                appearance === 'sistema' 
                  ? 'bg-theme-modal text-theme-primary shadow border border-theme-border' 
                  : 'text-theme-muted hover:text-theme-text hover:bg-theme-bg/50'
              }`}
            >
              <Monitor className="w-4 h-4" /> Sistema
            </button>
          </div>
        </div>

        {/* Grid de Temas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map(theme => {
            const isCurrent = currentThemeId === theme.id;
            return (
              <div 
                key={theme.id} 
                className={`glass-card p-5 relative overflow-hidden transition-all duration-300 flex flex-col h-full ${
                  isCurrent ? 'ring-2 ring-theme-primary ring-offset-2 ring-offset-theme-bg scale-[1.02]' : 'hover:scale-[1.01] hover:shadow-lg'
                }`}
                style={{
                  background: `linear-gradient(135deg, ${theme.backgroundColorLight} 0%, ${theme.backgroundColorDark} 150%)`
                }}
              >
                {/* Badge Tema Atual */}
                {isCurrent && (
                  <div className="absolute top-4 right-4 bg-theme-primary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md z-10">
                    <CheckCircle2 className="w-3 h-3" />
                    TEMA ATUAL
                  </div>
                )}
                
                {/* Header do Card */}
                <div className="mb-4">
                  <h2 className="text-xl font-bold mb-1" style={{ color: theme.textColorLight, fontFamily: theme.fontFamily.split(',')[0].replace(/['"]/g, '') }}>
                    {theme.nome}
                  </h2>
                  <div className="flex flex-wrap gap-2 text-xs font-medium">
                    <span className="px-2 py-0.5 rounded-md" style={{ backgroundColor: theme.primaryColor, color: '#fff' }}>
                      {theme.genero}
                    </span>
                    <span className="px-2 py-0.5 rounded-md" style={{ backgroundColor: 'rgba(0,0,0,0.1)', color: theme.textColorLight }}>
                      {theme.mood}
                    </span>
                  </div>
                </div>
                
                {/* Descrição */}
                <p className="text-sm mb-6 flex-1 opacity-90" style={{ color: theme.textColorLight }}>
                  {theme.descricao}
                </p>
                
                {/* Preview Colors & Botão */}
                <div className="mt-auto space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full shadow-inner border border-black/10" style={{ backgroundColor: theme.primaryColor }} title="Cor Primária"></div>
                    <div className="w-6 h-6 rounded-full shadow-inner border border-black/10" style={{ backgroundColor: theme.backgroundColorLight }} title="Fundo Claro"></div>
                    <div className="w-6 h-6 rounded-full shadow-inner border border-black/10" style={{ backgroundColor: theme.backgroundColorDark }} title="Fundo Escuro"></div>
                    <div className="w-6 h-6 rounded-full shadow-inner border border-white/20" style={{ backgroundColor: theme.cardColorDark }} title="Cor de Card"></div>
                  </div>
                  
                  <button 
                    onClick={() => changeTheme(theme.id)}
                    disabled={isCurrent}
                    className="w-full py-2.5 rounded-lg font-bold transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
                    style={{ 
                      backgroundColor: isCurrent ? 'rgba(0,0,0,0.1)' : theme.primaryColor, 
                      color: isCurrent ? theme.textColorLight : '#fff',
                    }}
                  >
                    {isCurrent ? 'Aplicado' : 'Aplicar Tema'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
