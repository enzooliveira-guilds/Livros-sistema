export const themes = [
  {
    id: 'bookflow_default',
    nome: 'BookFlow Padrão',
    descricao: 'Design limpo, moderno e com glassmorphism suave.',
    genero: 'Padrão',
    primaryColor: '#3b82f6', // blue-500
    primaryColorHover: '#2563eb', // blue-600
    backgroundColorLight: '#f8fafc', // slate-50
    backgroundColorDark: '#0f172a', // slate-900
    cardColorLight: 'rgba(255, 255, 255, 0.4)',
    cardColorDark: 'rgba(30, 41, 59, 0.4)',
    textColorLight: '#1e293b', // slate-800
    textColorDark: '#f8fafc', // slate-50
    textMutedLight: '#64748b', // slate-500
    textMutedDark: '#94a3b8', // slate-400
    borderColorLight: 'rgba(255, 255, 255, 0.2)',
    borderColorDark: 'rgba(51, 65, 85, 0.3)',
    fontFamily: "'Inter', sans-serif",
    mood: 'Moderno e Produtivo'
  },
  {
    id: 'romance_classico',
    nome: 'Romance Clássico',
    descricao: 'Tons pasteis de rosa e vinho, letras cursivas suaves.',
    genero: 'Romance',
    primaryColor: '#db2777', // pink-600
    primaryColorHover: '#be185d',
    backgroundColorLight: '#fdf2f8', // pink-50
    backgroundColorDark: '#4c0519', // rose-950
    cardColorLight: 'rgba(252, 231, 243, 0.6)',
    cardColorDark: 'rgba(136, 19, 55, 0.4)',
    textColorLight: '#831843', // pink-900
    textColorDark: '#fbcfe8', // pink-200
    textMutedLight: '#be185d',
    textMutedDark: '#f9a8d4',
    borderColorLight: 'rgba(244, 114, 182, 0.2)',
    borderColorDark: 'rgba(225, 29, 72, 0.3)',
    fontFamily: "'Playfair Display', serif",
    mood: 'Delicado, Amor Clássico'
  },
  {
    id: 'terror_gotico',
    nome: 'Terror Gótico',
    descricao: 'Para noites escuras e contos de Edgar Allan Poe.',
    genero: 'Terror',
    primaryColor: '#991b1b', // red-800
    primaryColorHover: '#7f1d1d',
    backgroundColorLight: '#d6d3d1', // stone-300
    backgroundColorDark: '#1c1917', // stone-900
    cardColorLight: 'rgba(245, 245, 244, 0.6)',
    cardColorDark: 'rgba(41, 37, 36, 0.6)',
    textColorLight: '#1c1917',
    textColorDark: '#f5f5f4',
    textMutedLight: '#57534e',
    textMutedDark: '#a8a29e',
    borderColorLight: 'rgba(120, 113, 108, 0.2)',
    borderColorDark: 'rgba(153, 27, 27, 0.3)',
    fontFamily: "'Crimson Text', serif",
    mood: 'Castelos, Corvos, Tensão'
  },
  {
    id: 'horror_cosmico',
    nome: 'Horror Cósmico',
    descricao: 'Cores abissais inspiradas no vazio lovecraftiano.',
    genero: 'Terror',
    primaryColor: '#4c1d95', // violet-900
    primaryColorHover: '#2e1065',
    backgroundColorLight: '#e0e7ff', // indigo-100
    backgroundColorDark: '#020617', // slate-950
    cardColorLight: 'rgba(199, 210, 254, 0.4)',
    cardColorDark: 'rgba(15, 23, 42, 0.6)',
    textColorLight: '#0f172a',
    textColorDark: '#c7d2fe',
    textMutedLight: '#312e81',
    textMutedDark: '#818cf8',
    borderColorLight: 'rgba(99, 102, 241, 0.2)',
    borderColorDark: 'rgba(76, 29, 149, 0.3)',
    fontFamily: "'Space Mono', monospace",
    mood: 'Vazio, Profundeza, Estrelas Mortas'
  },
  {
    id: 'suspense_thriller',
    nome: 'Suspense Thriller',
    descricao: 'Tensão com paleta escura e contrastes agressivos de vermelho.',
    genero: 'Suspense',
    primaryColor: '#dc2626', // red-600
    primaryColorHover: '#b91c1c',
    backgroundColorLight: '#f3f4f6', // gray-100
    backgroundColorDark: '#111827', // gray-900
    cardColorLight: 'rgba(255, 255, 255, 0.6)',
    cardColorDark: 'rgba(31, 41, 55, 0.6)',
    textColorLight: '#111827',
    textColorDark: '#f9fafb',
    textMutedLight: '#4b5563',
    textMutedDark: '#9ca3af',
    borderColorLight: 'rgba(107, 114, 128, 0.2)',
    borderColorDark: 'rgba(220, 38, 38, 0.3)',
    fontFamily: "'Roboto Condensed', sans-serif",
    mood: 'Mistério, Tensão, Sangue'
  },
  {
    id: 'high_fantasy',
    nome: 'Alta Fantasia',
    descricao: 'Dourados e verdes nobres de reinos élficos.',
    genero: 'Fantasia',
    primaryColor: '#059669', // emerald-600
    primaryColorHover: '#047857',
    backgroundColorLight: '#ecfdf5', // emerald-50
    backgroundColorDark: '#064e3b', // emerald-900
    cardColorLight: 'rgba(209, 250, 229, 0.5)',
    cardColorDark: 'rgba(6, 95, 70, 0.5)',
    textColorLight: '#064e3b',
    textColorDark: '#ecfdf5',
    textMutedLight: '#059669',
    textMutedDark: '#6ee7b7',
    borderColorLight: 'rgba(52, 211, 153, 0.3)',
    borderColorDark: 'rgba(217, 119, 6, 0.4)', // amber-500 tint
    fontFamily: "'Cinzel', serif",
    mood: 'Reinos, Magia, Heróis'
  },
  {
    id: 'dark_fantasy',
    nome: 'Fantasia Sombria',
    descricao: 'Magia corrompida, ruínas e ouro envelhecido.',
    genero: 'Fantasia',
    primaryColor: '#b45309', // amber-700
    primaryColorHover: '#92400e',
    backgroundColorLight: '#fafaf9', // stone-50
    backgroundColorDark: '#1a191c',
    cardColorLight: 'rgba(231, 229, 228, 0.6)',
    cardColorDark: 'rgba(41, 37, 36, 0.7)',
    textColorLight: '#292524',
    textColorDark: '#fef3c7',
    textMutedLight: '#57534e',
    textMutedDark: '#d97706',
    borderColorLight: 'rgba(168, 162, 158, 0.3)',
    borderColorDark: 'rgba(180, 83, 9, 0.4)',
    fontFamily: "'Lora', serif",
    mood: 'Ruínas, Espadas, Maldições'
  },
  {
    id: 'fantasia_medieval',
    nome: 'Fantasia Medieval',
    descricao: 'Tons de pergaminho antigo, madeira e musgo.',
    genero: 'Fantasia',
    primaryColor: '#65a30d', // lime-600
    primaryColorHover: '#4d7c0f',
    backgroundColorLight: '#fefce8', // yellow-50
    backgroundColorDark: '#422006', // amber-950
    cardColorLight: 'rgba(254, 240, 138, 0.4)',
    cardColorDark: 'rgba(113, 63, 18, 0.6)',
    textColorLight: '#422006',
    textColorDark: '#fef08a',
    textMutedLight: '#854d0e',
    textMutedDark: '#d9f99d',
    borderColorLight: 'rgba(202, 138, 4, 0.2)',
    borderColorDark: 'rgba(101, 163, 13, 0.3)',
    fontFamily: "'Merriweather', serif",
    mood: 'Pergaminhos, Mapas, Brasões'
  },
  {
    id: 'ficcao_cientifica',
    nome: 'Ficção Científica',
    descricao: 'Painéis futuristas, metais prateados e luzes azuis neon.',
    genero: 'Ficção Científica',
    primaryColor: '#0ea5e9', // sky-500
    primaryColorHover: '#0284c7', // sky-600
    backgroundColorLight: '#f0f9ff', // sky-50
    backgroundColorDark: '#0b1120',
    cardColorLight: 'rgba(255, 255, 255, 0.8)',
    cardColorDark: 'rgba(15, 23, 42, 0.7)',
    textColorLight: '#0f172a',
    textColorDark: '#e0f2fe',
    textMutedLight: '#475569',
    textMutedDark: '#38bdf8',
    borderColorLight: 'rgba(14, 165, 233, 0.2)',
    borderColorDark: 'rgba(14, 165, 233, 0.4)',
    fontFamily: "'Orbitron', sans-serif",
    mood: 'Espaço, Navegação, Futuro'
  },
  {
    id: 'cyberpunk',
    nome: 'Cyberpunk',
    descricao: 'Contraste agressivo de neon rosa e azul e preto.',
    genero: 'Ficção Científica',
    primaryColor: '#ec4899', // pink-500
    primaryColorHover: '#db2777',
    backgroundColorLight: '#fdf2f8',
    backgroundColorDark: '#09090b', // zinc-950
    cardColorLight: 'rgba(255, 255, 255, 0.5)',
    cardColorDark: 'rgba(24, 24, 27, 0.8)',
    textColorLight: '#18181b',
    textColorDark: '#f472b6',
    textMutedLight: '#d946ef', // fuchsia-500
    textMutedDark: '#06b6d4', // cyan-500
    borderColorLight: 'rgba(236, 72, 153, 0.3)',
    borderColorDark: 'rgba(236, 72, 153, 0.6)',
    fontFamily: "'Rajdhani', sans-serif",
    mood: 'Neon, Digital, Cidade Noturna'
  },
  {
    id: 'distopia',
    nome: 'Distopia',
    descricao: 'Vigilância rígida, cinza concreto e opressão.',
    genero: 'Ficção Científica',
    primaryColor: '#52525b', // zinc-500
    primaryColorHover: '#3f3f46',
    backgroundColorLight: '#e4e4e7', // zinc-200
    backgroundColorDark: '#18181b', // zinc-900
    cardColorLight: 'rgba(255, 255, 255, 0.3)',
    cardColorDark: 'rgba(39, 39, 42, 0.5)',
    textColorLight: '#09090b',
    textColorDark: '#f4f4f5',
    textMutedLight: '#71717a',
    textMutedDark: '#a1a1aa',
    borderColorLight: 'rgba(9, 9, 11, 0.1)',
    borderColorDark: 'rgba(250, 250, 250, 0.1)',
    fontFamily: "'Courier New', monospace",
    mood: 'Controle, Concreto, Vigilância'
  },
  {
    id: 'solarpunk',
    nome: 'Solarpunk',
    descricao: 'Natureza aliada a uma tecnologia sustentável.',
    genero: 'Ficção Científica',
    primaryColor: '#eab308', // yellow-500
    primaryColorHover: '#ca8a04',
    backgroundColorLight: '#f0fdf4', // green-50
    backgroundColorDark: '#14532d', // green-900
    cardColorLight: 'rgba(255, 255, 255, 0.7)',
    cardColorDark: 'rgba(22, 101, 52, 0.6)',
    textColorLight: '#14532d',
    textColorDark: '#fef08a',
    textMutedLight: '#166534',
    textMutedDark: '#4ade80',
    borderColorLight: 'rgba(234, 179, 8, 0.3)',
    borderColorDark: 'rgba(234, 179, 8, 0.4)',
    fontFamily: "'Quicksand', sans-serif",
    mood: 'Luz Solar, Plantas, Esperança'
  },
  {
    id: 'realismo_russo',
    nome: 'Realismo Russo',
    descricao: 'O inverno longo, reflexão humana e vinho envelhecido.',
    genero: 'Ficção Histórica',
    primaryColor: '#7c2d12', // orange-900 (brownish)
    primaryColorHover: '#9a3412',
    backgroundColorLight: '#f5f5f4', // stone-100
    backgroundColorDark: '#292524', // stone-800
    cardColorLight: 'rgba(231, 229, 228, 0.7)',
    cardColorDark: 'rgba(68, 64, 60, 0.5)',
    textColorLight: '#292524',
    textColorDark: '#f5f5f4',
    textMutedLight: '#57534e',
    textMutedDark: '#d6d3d1',
    borderColorLight: 'rgba(124, 45, 18, 0.2)',
    borderColorDark: 'rgba(214, 211, 209, 0.2)',
    fontFamily: "'PT Serif', serif",
    mood: 'Inverno, Tolstói, Drama Humano'
  },
  {
    id: 'poesia',
    nome: 'Poesia',
    descricao: 'Leveza absoluta. Lavandas, silêncio e brancos.',
    genero: 'Poesia',
    primaryColor: '#a855f7', // purple-500
    primaryColorHover: '#9333ea',
    backgroundColorLight: '#faf5ff', // fuchsia-50
    backgroundColorDark: '#3b0764', // purple-950
    cardColorLight: 'rgba(255, 255, 255, 0.7)',
    cardColorDark: 'rgba(88, 28, 135, 0.4)',
    textColorLight: '#4a044e', // fuchsia-900
    textColorDark: '#f3e8ff',
    textMutedLight: '#c084fc',
    textMutedDark: '#d8b4fe',
    borderColorLight: 'rgba(216, 180, 254, 0.3)',
    borderColorDark: 'rgba(216, 180, 254, 0.2)',
    fontFamily: "'Cormorant Garamond', serif",
    mood: 'Penas, Sensibilidade, Versos'
  },
  {
    id: 'mitologia',
    nome: 'Mitologia',
    descricao: 'Olimpo moderno com mármores brancos e azul marinho.',
    genero: 'Aventura',
    primaryColor: '#eab308', // yellow-500 (gold)
    primaryColorHover: '#ca8a04',
    backgroundColorLight: '#f8fafc',
    backgroundColorDark: '#1e3a8a', // blue-900
    cardColorLight: 'rgba(241, 245, 249, 0.8)',
    cardColorDark: 'rgba(30, 58, 138, 0.6)',
    textColorLight: '#1e3a8a',
    textColorDark: '#fef08a',
    textMutedLight: '#64748b',
    textMutedDark: '#93c5fd',
    borderColorLight: 'rgba(234, 179, 8, 0.3)',
    borderColorDark: 'rgba(234, 179, 8, 0.5)',
    fontFamily: "'Cinzel', serif",
    mood: 'Deuses, Templos, Ouro'
  },
  {
    id: 'ficcao_historica',
    nome: 'Ficção Histórica',
    descricao: 'Sépia e arquivos antigos.',
    genero: 'Ficção Histórica',
    primaryColor: '#d97706', // amber-600
    primaryColorHover: '#b45309',
    backgroundColorLight: '#fef3c7', // amber-50
    backgroundColorDark: '#451a03', // orange-950
    cardColorLight: 'rgba(253, 230, 138, 0.5)',
    cardColorDark: 'rgba(120, 53, 15, 0.5)',
    textColorLight: '#78350f',
    textColorDark: '#fde68a',
    textMutedLight: '#b45309',
    textMutedDark: '#fcd34d',
    borderColorLight: 'rgba(217, 119, 6, 0.2)',
    borderColorDark: 'rgba(253, 230, 138, 0.2)',
    fontFamily: "'EB Garamond', serif",
    mood: 'Arquivos, Sépia, Mapas'
  },
  {
    id: 'realismo_magico',
    nome: 'Realismo Mágico',
    descricao: 'Surrealismo com toques vibrantes de verde e turquesa.',
    genero: 'Romance',
    primaryColor: '#14b8a6', // teal-500
    primaryColorHover: '#0d9488',
    backgroundColorLight: '#f0fdfa', // teal-50
    backgroundColorDark: '#042f2e', // teal-950
    cardColorLight: 'rgba(204, 251, 241, 0.6)',
    cardColorDark: 'rgba(19, 78, 74, 0.6)',
    textColorLight: '#115e59',
    textColorDark: '#ccfbf1',
    textMutedLight: '#0d9488',
    textMutedDark: '#5eead4',
    borderColorLight: 'rgba(45, 212, 191, 0.3)',
    borderColorDark: 'rgba(20, 184, 166, 0.4)',
    fontFamily: "'Nunito', sans-serif",
    mood: 'Macondo, Surreal, Borboletas'
  },
  {
    id: 'literatura_infantil',
    nome: 'Literatura Infantil',
    descricao: 'Amigável, colorido e lúdico.',
    genero: 'Infantil',
    primaryColor: '#ef4444', // red-500
    primaryColorHover: '#dc2626',
    backgroundColorLight: '#fffbeb', // amber-50
    backgroundColorDark: '#1e3a8a', // blue-900 (night sky)
    cardColorLight: 'rgba(255, 255, 255, 0.8)',
    cardColorDark: 'rgba(30, 58, 138, 0.8)',
    textColorLight: '#1e3a8a', // blue-900
    textColorDark: '#fef3c7',
    textMutedLight: '#3b82f6',
    textMutedDark: '#60a5fa',
    borderColorLight: 'rgba(239, 68, 68, 0.2)',
    borderColorDark: 'rgba(250, 204, 21, 0.3)', // yellow
    fontFamily: "'Comic Sans MS', 'Fredoka One', cursive, sans-serif",
    mood: 'Lúdico, Simples, Estrelas'
  },
  {
    id: 'noir_detetive',
    nome: 'Noir Detetive',
    descricao: 'Anos 40 em Chicago, chuva e cinza fumaça.',
    genero: 'Suspense',
    primaryColor: '#fcd34d', // amber-300 (streetlight)
    primaryColorHover: '#fbbf24',
    backgroundColorLight: '#d4d4d8', // zinc-300
    backgroundColorDark: '#09090b', // zinc-950
    cardColorLight: 'rgba(228, 228, 231, 0.6)',
    cardColorDark: 'rgba(24, 24, 27, 0.8)',
    textColorLight: '#18181b',
    textColorDark: '#e4e4e7',
    textMutedLight: '#52525b',
    textMutedDark: '#a1a1aa',
    borderColorLight: 'rgba(39, 39, 42, 0.2)',
    borderColorDark: 'rgba(252, 211, 77, 0.3)',
    fontFamily: "'Courier New', monospace",
    mood: 'Chuva, Preto e Branco, Fumaça'
  },
  {
    id: 'aventura',
    nome: 'Aventura',
    descricao: 'Terra, folhas e selvas inexploradas.',
    genero: 'Aventura',
    primaryColor: '#ea580c', // orange-600
    primaryColorHover: '#c2410c',
    backgroundColorLight: '#fefce8', // yellow-50 (sand)
    backgroundColorDark: '#14532d', // green-900 (jungle)
    cardColorLight: 'rgba(254, 240, 138, 0.4)',
    cardColorDark: 'rgba(22, 101, 52, 0.6)',
    textColorLight: '#422006',
    textColorDark: '#fef08a',
    textMutedLight: '#854d0e',
    textMutedDark: '#86efac',
    borderColorLight: 'rgba(234, 88, 12, 0.2)',
    borderColorDark: 'rgba(234, 88, 12, 0.4)',
    fontFamily: "'Outfit', sans-serif",
    mood: 'Bússola, Selva, Areia'
  },
  {
    id: 'existencialismo',
    nome: 'Existencialismo',
    descricao: 'Apenas a ausência. Preto e branco brutal.',
    genero: 'Ficção Histórica',
    primaryColor: '#000000',
    primaryColorHover: '#333333',
    backgroundColorLight: '#ffffff',
    backgroundColorDark: '#000000',
    cardColorLight: 'rgba(255, 255, 255, 1)',
    cardColorDark: 'rgba(0, 0, 0, 1)',
    textColorLight: '#000000',
    textColorDark: '#ffffff',
    textMutedLight: '#777777',
    textMutedDark: '#999999',
    borderColorLight: 'rgba(0, 0, 0, 0.1)',
    borderColorDark: 'rgba(255, 255, 255, 0.2)',
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    mood: 'Brutalismo, Vazio, Silêncio'
  }
];
