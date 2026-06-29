import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { livrosService } from '../services/livrosService';
import { storageService } from '../services/storageService';
import { uploadsService } from '../services/uploadsService';

export default function BookFormModal({ isOpen, onClose, bookToEdit, onSave }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    titulo: '',
    autor: '',
    genero: '',
    descricao: '',
    total_paginas: '',
    paginas_lidas: '',
    status: 'Quero ler',
    favorito: false,
    capa_url: '',
    pdf_url: ''
  });

  const [capaFile, setCapaFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);

  useEffect(() => {
    if (bookToEdit) {
      setFormData({
        titulo: bookToEdit.titulo || '',
        autor: bookToEdit.autor || '',
        genero: bookToEdit.genero || '',
        descricao: bookToEdit.descricao || '',
        total_paginas: bookToEdit.total_paginas || '',
        paginas_lidas: bookToEdit.paginas_lidas || '',
        status: bookToEdit.status || 'Quero ler',
        favorito: bookToEdit.favorito || false,
        capa_url: bookToEdit.capa_url || '',
        pdf_url: bookToEdit.pdf_url || ''
      });
    } else {
      setFormData({
        titulo: '',
        autor: '',
        genero: '',
        descricao: '',
        total_paginas: '',
        paginas_lidas: '',
        status: 'Quero ler',
        favorito: false,
        capa_url: '',
        pdf_url: ''
      });
    }
    setCapaFile(null);
    setPdfFile(null);
    setError('');
  }, [bookToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (type === 'capa') setCapaFile(file);
    if (type === 'pdf') setPdfFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let finalCapaUrl = formData.capa_url;
      let finalPdfUrl = formData.pdf_url;

      // 1. Criar ou Atualizar o Livro base primeiro (para obtermos o ID se for novo)
      let currentBookId = bookToEdit?.id;
      
      const payloadBase = {
        titulo: formData.titulo,
        autor: formData.autor,
        genero: formData.genero,
        descricao: formData.descricao,
        total_paginas: formData.total_paginas ? parseInt(formData.total_paginas) : 0,
        paginas_lidas: formData.paginas_lidas ? parseInt(formData.paginas_lidas) : 0,
        status: formData.status,
        favorito: formData.favorito,
        usuario_id: user.id
      };

      if (!currentBookId) {
        // Criando novo livro para obter ID
        const newBook = await livrosService.addLivro(payloadBase);
        currentBookId = newBook.id;
      }

      // 2. Realizar os Uploads caso existam arquivos selecionados
      let needsUpdate = false;

      if (capaFile) {
        const url = await storageService.uploadFile(user.id, capaFile, 'covers');
        finalCapaUrl = url;
        needsUpdate = true;
        
        // Registrar na tabela uploads
        await uploadsService.registerUpload({
          usuario_id: user.id,
          livro_id: currentBookId,
          nome_arquivo: capaFile.name,
          tipo_arquivo: capaFile.type || 'image',
          tamanho_bytes: capaFile.size,
          url_arquivo: url
        });
      }

      if (pdfFile) {
        const url = await storageService.uploadFile(user.id, pdfFile, 'pdfs');
        finalPdfUrl = url;
        needsUpdate = true;
        
        // Registrar na tabela uploads
        await uploadsService.registerUpload({
          usuario_id: user.id,
          livro_id: currentBookId,
          nome_arquivo: pdfFile.name,
          tipo_arquivo: pdfFile.type || 'pdf',
          tamanho_bytes: pdfFile.size,
          url_arquivo: url
        });
      }

      // 3. Se for atualização ou tiver feito uploads, atualizar com URLs
      if (bookToEdit || needsUpdate) {
        const finalPayload = {
          ...payloadBase,
          capa_url: finalCapaUrl,
          pdf_url: finalPdfUrl
        };
        await livrosService.updateLivro(currentBookId, user.id, finalPayload);
      }

      onSave(); // Refresh the list
      onClose();
    } catch (err) {
      setError('Erro ao salvar: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-theme-bg border border-theme-border shadow-2xl rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative">
        <div className="p-6 border-b border-theme-border flex justify-between items-center sticky top-0 bg-theme-bg z-10">
          <h2 className="text-2xl font-bold text-theme-text">{bookToEdit ? 'Editar Livro' : 'Novo Livro'}</h2>
          <button onClick={onClose} className="text-2xl text-theme-muted hover:text-theme-text transition-colors">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</div>}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-theme-text">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Título *</label>
              <input type="text" name="titulo" required value={formData.titulo} onChange={handleChange} className="theme-input" />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Autor</label>
              <input type="text" name="autor" value={formData.autor} onChange={handleChange} className="theme-input" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Gênero</label>
              <input type="text" name="genero" value={formData.genero} onChange={handleChange} className="theme-input" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Descrição</label>
              <textarea name="descricao" rows="3" value={formData.descricao} onChange={handleChange} className="theme-textarea" />
            </div>

            {/* UPLOADS DE ARQUIVOS */}
            <div className="md:col-span-2 border-t border-theme-border pt-4 mt-2">
              <h3 className="font-semibold text-lg mb-2 text-theme-primary">Arquivos</h3>
            </div>
            
            <div className="md:col-span-2 text-theme-text">
              <label className="block text-sm font-medium mb-1">Upload da Capa (Imagem)</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => handleFileChange(e, 'capa')} 
                className="theme-input text-sm" 
              />
              {formData.capa_url && !capaFile && (
                <p className="text-xs text-green-600 mt-1">✓ Capa atual cadastrada</p>
              )}
            </div>

            <div className="md:col-span-2 text-theme-text">
              <label className="block text-sm font-medium mb-1">Upload do PDF do Livro</label>
              <input 
                type="file" 
                accept=".pdf"
                onChange={(e) => handleFileChange(e, 'pdf')} 
                className="theme-input text-sm" 
              />
              {formData.pdf_url && !pdfFile && (
                <p className="text-xs text-green-600 mt-1">✓ PDF atual cadastrado</p>
              )}
            </div>

            <div className="md:col-span-2 border-t border-theme-border pt-4 mt-2">
              <h3 className="font-semibold text-lg mb-2 text-theme-primary">Progresso e Status</h3>
            </div>

            <div className="text-theme-text">
              <label className="block text-sm font-medium mb-1">Total de Páginas</label>
              <input type="number" min="0" name="total_paginas" value={formData.total_paginas} onChange={handleChange} className="theme-input" />
            </div>

            <div className="text-theme-text">
              <label className="block text-sm font-medium mb-1">Páginas Lidas</label>
              <input type="number" min="0" name="paginas_lidas" value={formData.paginas_lidas} onChange={handleChange} className="theme-input" />
            </div>

            <div className="text-theme-text">
              <label className="block text-sm font-medium mb-1">Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="theme-select">
                <option value="Quero ler">Quero ler</option>
                <option value="Lendo">Lendo</option>
                <option value="Concluído">Concluído</option>
                <option value="Abandonado">Abandonado</option>
              </select>
            </div>
            
            <div className="flex items-center mt-6 text-theme-text">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="favorito" checked={formData.favorito} onChange={handleChange} className="theme-checkbox" />
                <span className="text-sm font-medium">Marcar como favorito ⭐</span>
              </label>
            </div>
          </div>

          <div className="pt-4 flex gap-3 justify-end sticky bottom-0 bg-theme-bg p-4 -mx-6 -mb-6 border-t border-theme-border z-10">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-theme-input hover:bg-theme-border border border-theme-border text-theme-text rounded-lg transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50 flex items-center gap-2">
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Salvando (Upload)...
                </>
              ) : 'Salvar Livro'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
