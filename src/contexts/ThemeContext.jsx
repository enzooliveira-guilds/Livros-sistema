import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { useAuth } from './AuthContext';
import { themes } from '../utils/themes';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const { user } = useAuth();
  const [currentThemeId, setCurrentThemeId] = useState('bookflow_default');
  const [appearance, setAppearance] = useState('sistema'); // claro, escuro, sistema
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme and appearance from localStorage or DB
  useEffect(() => {
    const loadPreferences = async () => {
      // 1. Check local storage first for immediate paint
      const localTheme = localStorage.getItem('bookflow_theme');
      if (localTheme && themes.some(t => t.id === localTheme)) {
        setCurrentThemeId(localTheme);
      }
      
      const localAppearance = localStorage.getItem('bookflow_appearance');
      if (localAppearance && ['claro', 'escuro', 'sistema'].includes(localAppearance)) {
        setAppearance(localAppearance);
      }

      // 2. If logged in, fetch from profile
      if (user) {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('tema_preferido, modo_aparencia')
            .eq('id', user.id)
            .single();

          if (data) {
            if (data.tema_preferido && themes.some(t => t.id === data.tema_preferido)) {
              setCurrentThemeId(data.tema_preferido);
              localStorage.setItem('bookflow_theme', data.tema_preferido);
            }
            if (data.modo_aparencia && ['claro', 'escuro', 'sistema'].includes(data.modo_aparencia)) {
              setAppearance(data.modo_aparencia);
              localStorage.setItem('bookflow_appearance', data.modo_aparencia);
            }
          }
        } catch (err) {
          console.error("Erro ao carregar preferências do perfil:", err);
        }
      }
    };

    loadPreferences();
  }, [user]);

  // Calculate Dark Mode based on appearance and system preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const applyDarkMode = () => {
      let dark = false;
      if (appearance === 'escuro') {
        dark = true;
      } else if (appearance === 'claro') {
        dark = false;
      } else {
        dark = mediaQuery.matches; // sistema
      }
      
      setIsDarkMode(dark);
      
      // Update HTML class for Tailwind native dark mode support
      if (dark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    applyDarkMode();
    
    const listener = (e) => applyDarkMode();
    mediaQuery.addEventListener('change', listener);
    
    return () => mediaQuery.removeEventListener('change', listener);
  }, [appearance]);

  // Apply CSS Variables based on Theme and isDarkMode
  useEffect(() => {
    const theme = themes.find(t => t.id === currentThemeId) || themes[0];
    const root = document.documentElement;

    root.style.setProperty('--theme-primary', theme.primaryColor);
    root.style.setProperty('--theme-primary-hover', theme.primaryColorHover);
    root.style.setProperty('--theme-font', theme.fontFamily);

    if (isDarkMode) {
      root.style.setProperty('--theme-bg', theme.backgroundColorDark);
      root.style.setProperty('--theme-card', theme.cardColorDark);
      root.style.setProperty('--theme-text', theme.textColorDark);
      root.style.setProperty('--theme-text-muted', theme.textMutedDark);
      root.style.setProperty('--theme-border', theme.borderColorDark);
      root.style.setProperty('--theme-modal', theme.backgroundColorDark);
      
      // Form fields variables - Dark Mode (High Contrast)
      root.style.setProperty('--theme-input-bg', 'rgba(0, 0, 0, 0.4)'); 
      root.style.setProperty('--theme-input-text', theme.textColorDark);
      root.style.setProperty('--theme-input-placeholder', 'rgba(255, 255, 255, 0.5)');
      root.style.setProperty('--theme-input-border', 'rgba(255, 255, 255, 0.2)');
    } else {
      root.style.setProperty('--theme-bg', theme.backgroundColorLight);
      root.style.setProperty('--theme-card', theme.cardColorLight);
      root.style.setProperty('--theme-text', theme.textColorLight);
      root.style.setProperty('--theme-text-muted', theme.textMutedLight);
      root.style.setProperty('--theme-border', theme.borderColorLight);
      root.style.setProperty('--theme-modal', theme.backgroundColorLight);
      
      // Form fields variables - Light Mode
      root.style.setProperty('--theme-input-bg', 'rgba(255, 255, 255, 0.7)');
      root.style.setProperty('--theme-input-text', theme.textColorLight);
      root.style.setProperty('--theme-input-placeholder', 'rgba(0, 0, 0, 0.4)');
      root.style.setProperty('--theme-input-border', theme.borderColorLight);
    }
  }, [currentThemeId, isDarkMode]);

  const changeTheme = async (themeId) => {
    if (!themes.some(t => t.id === themeId)) return;
    
    setCurrentThemeId(themeId);
    localStorage.setItem('bookflow_theme', themeId);

    if (user) {
      try {
        await supabase
          .from('profiles')
          .update({ tema_preferido: themeId })
          .eq('id', user.id);
      } catch (err) {
        console.error("Erro ao salvar tema no perfil:", err);
      }
    }
  };

  const changeAppearance = async (newAppearance) => {
    if (!['claro', 'escuro', 'sistema'].includes(newAppearance)) return;
    
    setAppearance(newAppearance);
    localStorage.setItem('bookflow_appearance', newAppearance);

    if (user) {
      try {
        await supabase
          .from('profiles')
          .update({ modo_aparencia: newAppearance })
          .eq('id', user.id);
      } catch (err) {
        // Ignora erro caso a coluna ainda não exista no Supabase
        console.warn("Erro ao salvar aparência no perfil (a coluna pode não existir ainda):", err);
      }
    }
  };

  return (
    <ThemeContext.Provider value={{ currentThemeId, changeTheme, themes, appearance, changeAppearance, isDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
