import { useState, useEffect, useMemo, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { livrosService } from '../services/livrosService';
import BookCard from '../components/BookCard';
import BookFormModal from '../components/BookFormModal';
import BackToDashboardButton from '../components/BackToDashboardButton';
import { Link } from 'react-router-dom';

export default function MyBooks() {
  const { user } = useAuth();
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookToEdit, setBookToEdit] = useState(null);

  // Selection & Bulk Delete states
  const [selectedBooks, setSelectedBooks] = useState([]);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
  const [isDeletingBulk, setIsDeletingBulk] = useState(false);

  // Filters & Sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'title'

  const fetchLivros = useCallback(async () => {
    try {
      setLoading(true);
      const data = await livrosService.getLivros(user.id);
      setLivros(data);
    } catch (err) {
      setError('Erro ao carregar livros: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => {
    fetchLivros();
  }, [fetchLivros]);

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este livro?')) return;
    try {
      await livrosService.deleteLivro(id, user.id);
      setLivros(livros.filter(l => l.id !== id));
      setSelectedBooks(prev => prev.filter(selectedId => selectedId !== id));
    } catch (err) {
      alert('Erro ao excluir: ' + err.message);
    }
  };

  const handleToggleFavorite = async (id, isFavorite) => {
    try {
      await livrosService.toggleFavorito(id, user.id, isFavorite);
      setLivros(livros.map(l => l.id === id ? { ...l, favorito: isFavorite } : l));
    } catch (err) {
      alert('Erro ao favoritar: ' + err.message);
    }
  };

  const handleReadBook = async (book) => {
    try {
      await livrosService.updateUltimaLeitura(book.id, user.id);
      setLivros(prev => prev.map(l => 
        l.id === book.id 
          ? { ...l, ultima_leitura_at: new Date().toISOString() } 
          : l
      ));
    } catch (err) {
      console.error('Erro ao atualizar data de leitura:', err);
    }
  };

  const openNewBookModal = () => {
    setBookToEdit(null);
    setIsModalOpen(true);
  };

  const openEditBookModal = (book) => {
    setBookToEdit(book);
    setIsModalOpen(true);
  };

  // Selection Handlers
  const handleSelectBook = (id) => {
    setSelectedBooks(prev => 
      prev.includes(id) ? prev.filter(bookId => bookId !== id) : [...prev, id]
    );
  };

  const filteredAndSortedLivros = useMemo(() => {
    return livros
      .filter(l => {
        const matchesSearch = l.titulo.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'Todos' || l.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'title') {
          return a.titulo.localeCompare(b.titulo);
        }
        return new Date(b.created_at) - new Date(a.created_at);
      });
  }, [livros, searchTerm, statusFilter, sortBy]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedBooks(filteredAndSortedLivros.map(book => book.id));
    } else {
      setSelectedBooks([]);
    }
  };

  const handleBulkDelete = async () => {
    try {
      setIsDeletingBulk(true);
      await livrosService.deleteLivrosEmMassa(selectedBooks, user.id);
      setLivros(livros.filter(l => !selectedBooks.includes(l.id)));
      setSelectedBooks([]);
      setIsBulkDeleteModalOpen(false);
      alert('Livros excluídos com sucesso!');
    } catch (err) {
      alert('Erro ao excluir livros selecionados: ' + err.message);
    } finally {
      setIsDeletingBulk(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-6 relative">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header & Controls */}
        <div className="glass-card p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-3xl font-bold text-theme-text">Meus Livros</h1>
          <div className="flex flex-col sm:flex-row gap-3">
            <BackToDashboardButton />
            <Link to="/importar-livros" className="px-4 py-2 bg-slate-200 text-theme-text dark:bg-slate-700 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors whitespace-nowrap text-center">
              Importar CSV
            </Link>
            <button onClick={openNewBookModal} className="btn-primary whitespace-nowrap">
              + Novo Livro
            </button>
          </div>
        </div>

        {/* Filters and Select All */}
        <div className="glass-card p-4 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex items-center gap-2 pl-2">
            <input 
              type="checkbox"
              id="selectAll"
              checked={selectedBooks.length === filteredAndSortedLivros.length && filteredAndSortedLivros.length > 0}
              onChange={handleSelectAll}
              disabled={filteredAndSortedLivros.length === 0}
              className="theme-checkbox disabled:opacity-50"
            />
            <label htmlFor="selectAll" className="text-sm font-medium cursor-pointer text-theme-text">
              Selecionar Todos
            </label>
          </div>
          
          <div className="h-6 w-px bg-theme-border hidden md:block mx-2"></div>

          <input 
            type="text" 
            placeholder="Buscar por título..." 
            className="theme-input flex-grow"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select 
            className="theme-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="Todos">Todos os status</option>
            <option value="Quero ler">Quero ler</option>
            <option value="Lendo">Lendo</option>
            <option value="Concluído">Concluído</option>
            <option value="Abandonado">Abandonado</option>
          </select>
          <select 
            className="theme-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date">Mais recentes</option>
            <option value="title">Ordem alfabética</option>
          </select>
        </div>

        {/* Floating Action Bar for Bulk Selection */}
        {selectedBooks.length > 0 && (
          <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 animate-fade-in-up">
            <div className="glass-card shadow-2xl border border-primary-500/30 px-6 py-4 flex items-center gap-6 rounded-full">
              <span className="font-semibold text-theme-text">
                {selectedBooks.length} {selectedBooks.length === 1 ? 'livro selecionado' : 'livros selecionados'}
              </span>
              <div className="h-6 w-px bg-slate-300 dark:bg-slate-600"></div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setSelectedBooks([])}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => setIsBulkDeleteModalOpen(true)}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full text-sm font-semibold transition-colors shadow-lg shadow-red-600/20"
                >
                  Excluir Selecionados
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Loading / Error States */}
        {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg">{error}</div>}
        {loading && !error && <div className="text-center p-8 text-slate-500">Carregando livros...</div>}

        {/* Book Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-24">
            {filteredAndSortedLivros.length > 0 ? (
              filteredAndSortedLivros.map(book => (
                <BookCard 
                  key={book.id} 
                  book={book} 
                  onEdit={openEditBookModal}
                  onDelete={handleDelete}
                  onToggleFavorite={handleToggleFavorite}
                  isSelected={selectedBooks.includes(book.id)}
                  onSelect={handleSelectBook}
                  showReadButton={true}
                  onRead={handleReadBook}
                />
              ))
            ) : (
              <div className="col-span-full text-center p-12 glass-card text-slate-500">
                Nenhum livro encontrado. Clique em "+ Novo Livro" para começar!
              </div>
            )}
          </div>
        )}

      </div>

      <BookFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        bookToEdit={bookToEdit}
        onSave={fetchLivros}
      />

      {/* Bulk Delete Confirmation Modal */}
      {isBulkDeleteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-card max-w-md w-full p-6 space-y-6">
            <h3 className="text-2xl font-bold text-red-600">Atenção!</h3>
            <p className="text-lg">
              Você está prestes a excluir <strong>{selectedBooks.length}</strong> {selectedBooks.length === 1 ? 'livro' : 'livros'}.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Esta ação é irreversível e os dados não poderão ser recuperados. Deseja continuar?
            </p>
            
            <div className="flex gap-3 justify-end pt-4">
              <button 
                onClick={() => setIsBulkDeleteModalOpen(false)}
                disabled={isDeletingBulk}
                className="px-4 py-2 bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleBulkDelete}
                disabled={isDeletingBulk}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isDeletingBulk ? 'Excluindo...' : 'Sim, excluir permanentemente'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
