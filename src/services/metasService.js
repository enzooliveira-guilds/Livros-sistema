import { supabase } from './supabase';

export const metasService = {
  // Buscar metas do usuário
  getMetas: async (userId) => {
    const { data, error } = await supabase
      .from('metas_leitura')
      .select('*')
      .eq('usuario_id', userId)
      .order('ano', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Adicionar uma nova meta
  addMeta: async (metaData) => {
    const { data, error } = await supabase
      .from('metas_leitura')
      .insert([metaData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Atualizar uma meta existente
  updateMeta: async (id, userId, updates) => {
    const { data, error } = await supabase
      .from('metas_leitura')
      .update(updates)
      .eq('id', id)
      .eq('usuario_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Excluir uma meta
  deleteMeta: async (id, userId) => {
    const { error } = await supabase
      .from('metas_leitura')
      .delete()
      .eq('id', id)
      .eq('usuario_id', userId);
    
    if (error) throw error;
    return true;
  }
};
