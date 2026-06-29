export default function BookCard({ book, onEdit, onDelete, onToggleFavorite, isSelected, onSelect, onRead, showSelection = true, showReadButton = false }) {
  const percentage = book.total_paginas 
    ? Math.min(Math.round((book.paginas_lidas / book.total_paginas) * 100), 100) 
    : 0;

  const statusColors = {
    'Quero ler': 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
    'Lendo': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'Concluído': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'Abandonado': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <div className={`glass-card overflow-hidden flex flex-col h-full hover:shadow-2xl transition-all duration-300 relative group ${isSelected ? 'ring-2 ring-primary-500' : ''}`}>
      
      {/* Checkbox de Seleção (Flutuante no canto superior esquerdo com fundo) */}
      {showSelection && (
        <div className="absolute top-2 left-2 z-20 bg-theme-card/80 backdrop-blur p-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center border border-theme-border/50" style={{ opacity: isSelected ? 1 : undefined }}>
          <input 
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect && onSelect(book.id)}
            className="w-5 h-5 rounded border-theme-border text-theme-primary focus:ring-theme-primary cursor-pointer shadow-sm"
            title="Selecionar livro"
          />
        </div>
      )}

      {/* Capa do Livro */}
      {book.capa_url && (
        <div className="w-full h-48 bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
          <img 
            src={book.capa_url} 
            alt={`Capa do livro ${book.titulo}`} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-5 flex-grow flex flex-col gap-3">
        {/* Título e Ações Agrupadas */}
        <div className="flex justify-between items-start gap-2">
          <div className="space-y-1 min-w-0 flex-1">
            <h3 className="font-bold text-lg leading-tight truncate text-theme-text" title={book.titulo}>{book.titulo}</h3>
            <p className="text-sm text-theme-muted font-medium truncate" title={book.autor}>{book.autor}</p>
          </div>
          
          <div className="flex items-center gap-1 flex-shrink-0 bg-theme-bg/50 rounded-lg p-1 border border-theme-border/50 shadow-sm">
            {onEdit && (
              <button 
                onClick={() => onEdit(book)}
                className="p-1.5 text-theme-muted hover:text-theme-primary transition-colors rounded-md hover:bg-theme-card"
                title="Editar"
              >
                ✏️
              </button>
            )}
            {onDelete && (
              <button 
                onClick={() => onDelete(book.id)}
                className="p-1.5 text-theme-muted hover:text-red-500 transition-colors rounded-md hover:bg-theme-card"
                title="Excluir"
              >
                🗑️
              </button>
            )}
            {onToggleFavorite && (
              <button 
                onClick={() => onToggleFavorite(book.id, !book.favorito)}
                className={`p-1.5 transition-transform hover:scale-110 rounded-md hover:bg-theme-card ${book.favorito ? 'text-yellow-500' : 'text-theme-muted'}`}
                title={book.favorito ? "Remover dos favoritos" : "Favoritar"}
              >
                {book.favorito ? '⭐' : '☆'}
              </button>
            )}
          </div>
        </div>

        {book.genero && (
          <div>
            <span className="inline-block px-2 py-1 bg-theme-primary/10 text-theme-primary text-xs rounded-full font-semibold border border-theme-primary/20">
              {book.genero}
            </span>
          </div>
        )}
        
        {book.descricao && (
          <p className="text-sm text-theme-muted line-clamp-2 mt-1">
            {book.descricao}
          </p>
        )}
      </div>

      {/* Rodapé do Card (Status, Progresso, Botão Ler) */}
      <div className="bg-theme-bg/30 p-5 border-t border-theme-border/50 space-y-3 mt-auto">
        <div className="flex justify-between items-center text-sm">
          <span className={`px-2 py-1 rounded-md font-medium text-xs ${statusColors[book.status] || statusColors['Quero ler']}`}>
            {book.status || 'Quero ler'}
          </span>
          <span className="text-theme-muted font-medium text-xs">{percentage}% lido</span>
        </div>
        
        <div className="w-full bg-theme-border rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-theme-primary h-1.5 rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_var(--theme-primary)]" 
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        <div className="flex justify-between text-[11px] text-theme-muted font-medium">
          <span>{book.paginas_lidas || 0} pág.</span>
          <span>{book.total_paginas || 0} pág.</span>
        </div>

        {showReadButton && (
          <div className="pt-2">
            {book.pdf_url ? (
              <a 
                href={book.pdf_url} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => onRead && onRead(book)}
                className="flex items-center justify-center gap-2 w-full text-center text-sm px-4 py-2 bg-theme-primary text-white rounded-lg font-medium hover:brightness-110 transition-all shadow-sm"
              >
                📖 Continuar lendo
              </a>
            ) : (
              <button disabled className="w-full text-center text-sm px-4 py-2 bg-theme-bg border border-theme-border text-theme-muted rounded-lg font-medium opacity-60 cursor-not-allowed">
                Sem PDF anexado
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
