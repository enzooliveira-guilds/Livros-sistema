import { supabase } from './supabase';

export const livrosService = {
  // Buscar livros do usuário
  getLivros: async (userId) => {
    const { data, error } = await supabase
      .from('livros')
      .select('*')
      .eq('usuario_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Adicionar um novo livro
  addLivro: async (livroData) => {
    const { data, error } = await supabase
      .from('livros')
      .insert([livroData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Atualizar um livro existente
  updateLivro: async (id, userId, updates) => {
    const { data, error } = await supabase
      .from('livros')
      .update(updates)
      .eq('id', id)
      .eq('usuario_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Excluir um livro
  deleteLivro: async (id, userId) => {
    const { error } = await supabase
      .from('livros')
      .delete()
      .eq('id', id)
      .eq('usuario_id', userId);
    
    if (error) throw error;
    return true;
  },

  // Excluir livros em massa
  deleteLivrosEmMassa: async (ids, userId) => {
    const { error } = await supabase
      .from('livros')
      .delete()
      .in('id', ids)
      .eq('usuario_id', userId);
    
    if (error) throw error;
    return true;
  },
  
  // Atualizar progresso e status
  updateProgresso: async (id, userId, paginasLidas, status) => {
    const { data, error } = await supabase
      .from('livros')
      .update({ paginas_lidas: paginasLidas, status })
      .eq('id', id)
      .eq('usuario_id', userId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },
  
  // Alternar favorito
  toggleFavorito: async (id, userId, favorito) => {
    const { data, error } = await supabase
      .from('livros')
      .update({ favorito })
      .eq('id', id)
      .eq('usuario_id', userId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },
  
  // Atualizar data de última leitura
  updateUltimaLeitura: async (id, userId) => {
    const { data, error } = await supabase
      .from('livros')
      .update({ ultima_leitura_at: new Date().toISOString() })
      .eq('id', id)
      .eq('usuario_id', userId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  }
};
