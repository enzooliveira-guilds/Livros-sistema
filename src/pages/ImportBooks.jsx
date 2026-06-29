import { useState } from 'react';
import Papa from 'papaparse';
import { useAuth } from '../contexts/AuthContext';
import { livrosService } from '../services/livrosService';
import { importacoesService } from '../services/importacoesService';
import { Link } from 'react-router-dom';
import BackToDashboardButton from '../components/BackToDashboardButton';

export default function ImportBooks() {
  const { user } = useAuth();
  const [file, setFile] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError('');
      setResults(null);
      
      Papa.parse(selectedFile, {
        header: true,
        skipEmptyLines: true,
        complete: function(results) {
          if (results.errors.length > 0) {
            setError('Erro ao ler CSV: verifique se o formato está correto.');
            setPreviewData([]);
          } else {
            setPreviewData(results.data);
          }
        },
        error: function(err) {
          setError(err.message);
        }
      });
    }
  };

  const processImport = async () => {
    if (!previewData.length) return;
    
    setLoading(true);
    setResults(null);
    let successCount = 0;
    let errorCount = 0;

    for (let row of previewData) {
      try {
        const payload = {
          usuario_id: user.id,
          titulo: row.titulo || 'Sem título',
          autor: row.autor || '',
          genero: row.genero || '',
          descricao: row.descricao || '',
          total_paginas: row.total_paginas ? parseInt(row.total_paginas) : 0,
          paginas_lidas: row.paginas_lidas ? parseInt(row.paginas_lidas) : 0,
          status: row.status || 'Quero ler',
          favorito: row.favorito?.toLowerCase() === 'true' || row.favorito === '1',
          capa_url: row.capa_url || '',
          pdf_url: row.pdf_url || ''
        };

        await livrosService.addLivro(payload);
        successCount++;
      } catch (err) {
        console.error('Erro ao importar linha:', row, err);
        errorCount++;
      }
    }

    try {
      await importacoesService.registerImport({
        usuario_id: user.id,
        nome_arquivo: file.name,
        quantidade_registros: previewData.length,
        registros_importados: successCount,
        registros_com_erro: errorCount,
        status: errorCount === 0 ? 'Concluído' : (successCount > 0 ? 'Parcial' : 'Falha')
      });
    } catch (err) {
      console.error('Erro ao registrar histórico de importação', err);
    }

    setResults({ total: previewData.length, success: successCount, errors: errorCount });
    setLoading(false);
    setFile(null);
    setPreviewData([]);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-6">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <div className="glass-card p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-3xl font-bold text-theme-text">Importar Livros (CSV)</h1>
          <BackToDashboardButton />
        </div>

        <div className="glass-card p-6 space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium">Selecione o arquivo .csv</label>
            <input 
              type="file" 
              accept=".csv"
              onChange={handleFileChange} 
              className="theme-input text-sm" 
            />
            <p className="text-xs text-slate-500">
              O CSV deve conter colunas (cabeçalho) correspondentes aos campos do livro (ex: titulo, autor, total_paginas, status).
            </p>
          </div>

          {error && <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</div>}

          {results && (
            <div className={`p-4 rounded-lg border ${results.errors > 0 ? 'bg-orange-50 border-orange-200 dark:bg-orange-900/30 dark:border-orange-800' : 'bg-green-50 border-green-200 dark:bg-green-900/30 dark:border-green-800'}`}>
              <h3 className="font-bold mb-2">Importação Finalizada!</h3>
              <ul className="text-sm space-y-1">
                <li>Total lido: {results.total}</li>
                <li className="text-green-700 dark:text-green-400">Importados com sucesso: {results.success}</li>
                <li className={results.errors > 0 ? "text-red-700 dark:text-red-400" : ""}>Falhas: {results.errors}</li>
              </ul>
            </div>
          )}

          {previewData.length > 0 && !loading && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Prévia dos Dados ({previewData.length} registros encontrados)</h3>
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50">
                    <tr>
                      {Object.keys(previewData[0]).slice(0, 5).map(key => (
                        <th key={key} className="px-4 py-3 font-medium">{key}</th>
                      ))}
                      {Object.keys(previewData[0]).length > 5 && <th className="px-4 py-3 font-medium">...</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {previewData.slice(0, 5).map((row, i) => (
                      <tr key={i} className="border-t border-slate-200 dark:border-slate-700">
                        {Object.keys(previewData[0]).slice(0, 5).map(key => (
                          <td key={key} className="px-4 py-2 truncate max-w-[150px]">{row[key]}</td>
                        ))}
                        {Object.keys(previewData[0]).length > 5 && <td className="px-4 py-2">...</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {previewData.length > 5 && <p className="text-xs text-slate-500 italic">Mostrando apenas os 5 primeiros registros.</p>}
              
              <button 
                onClick={processImport} 
                className="btn-primary w-full md:w-auto mt-4"
              >
                Confirmar Importação
              </button>
            </div>
          )}

          {loading && (
            <div className="p-8 text-center text-slate-500 flex flex-col items-center justify-center space-y-3">
              <svg className="animate-spin h-8 w-8 text-primary-600" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p>Processando importação... Por favor aguarde.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
