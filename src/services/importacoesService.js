import { supabase } from './supabase';

export const importacoesService = {
  // Registra o histórico de importação
  registerImport: async (importData) => {
    // importData: { usuario_id, nome_arquivo, quantidade_registros, registros_importados, registros_com_erro, status }
    const { data, error } = await supabase
      .from('importacoes_csv')
      .insert([importData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Busca histórico de importações do usuário logado
  getImports: async (userId) => {
    const { data, error } = await supabase
      .from('importacoes_csv')
      .select('*')
      .eq('usuario_id', userId)
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    return data;
  }
};
