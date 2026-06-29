export const elosList = [
  { max: 11, nome: 'Leitor Iniciante', proximo: 'Aprendiz das Páginas', cor: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200' },
  { max: 23, nome: 'Aprendiz das Páginas', proximo: 'Explorador Literário', cor: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' },
  { max: 35, nome: 'Explorador Literário', proximo: 'Guardião da Estante', cor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300' },
  { max: 47, nome: 'Guardião da Estante', proximo: 'Cronista Literário', cor: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300' },
  { max: 59, nome: 'Cronista Literário', proximo: 'Erudito das Letras', cor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300' },
  { max: 71, nome: 'Erudito das Letras', proximo: 'Mestre dos Livros', cor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' },
  { max: 83, nome: 'Mestre dos Livros', proximo: 'Sábio da Biblioteca', cor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300' },
  { max: 95, nome: 'Sábio da Biblioteca', proximo: 'Arquimago do Conhecimento', cor: 'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300' },
  { max: 107, nome: 'Arquimago do Conhecimento', proximo: 'Lenda Literária', cor: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300' },
  { max: Infinity, nome: 'Lenda Literária', proximo: null, cor: 'bg-gradient-to-r from-amber-300 to-yellow-500 text-yellow-900 font-bold shadow-sm' },
];

export function getEloLiterario(totalLivrosLidos) {
  const eloAtual = elosList.find(elo => totalLivrosLidos <= elo.max);
  const faltam = eloAtual.max === Infinity ? 0 : (eloAtual.max + 1) - totalLivrosLidos;
  
  return {
    nome: eloAtual.nome,
    proximo: eloAtual.proximo,
    cor: eloAtual.cor,
    maxAtual: eloAtual.max,
    faltam
  };
}
