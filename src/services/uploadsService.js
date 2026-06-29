import { supabase } from './supabase';

export const uploadsService = {
  // Registra um upload na tabela public.uploads
  registerUpload: async (uploadData) => {
    // uploadData: { usuario_id, livro_id, nome_arquivo, tipo_arquivo, tamanho_bytes, url_arquivo }
    const { data, error } = await supabase
      .from('uploads')
      .insert([uploadData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Busca uploads relacionados a um livro específico (opcional para o futuro)
  getUploadsByLivro: async (userId, livroId) => {
    const { data, error } = await supabase
      .from('uploads')
      .select('*')
      .eq('usuario_id', userId)
      .eq('livro_id', livroId);
      
    if (error) throw error;
    return data;
  }
};
