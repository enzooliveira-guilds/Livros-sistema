import { supabase } from './supabase';

export const profilesService = {
  // Buscar o perfil do usuário, criando um vazio se não existir
  getProfile: async (userId, userEmail = '') => {
    let { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    // Se o perfil não existir (código PGRST116 ou erro similar sem dados), criamos um vazio
    if (!data) {
      const defaultUsername = userEmail ? userEmail.split('@')[0] : `user_${userId.substring(0, 5)}`;
      const defaultNome = userEmail || 'Usuário';

      const { data: newProfile, error: insertError } = await supabase
        .from('profiles')
        .insert([{ 
          id: userId,
          nome: defaultNome,
          username: defaultUsername,
          bio: '',
          foto_perfil: null,
          meta_leitura_anual: 12
        }])
        .select()
        .single();
        
      if (insertError) {
        // Trata a condição de corrida (React Strict Mode disparando 2x)
        if (insertError.code === '23505') {
          const { data: existingProfile, error: refetchError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();
            
          if (refetchError) throw refetchError;
          return existingProfile;
        }
        throw insertError;
      }
      return newProfile;
    }
    
    if (error && error.code !== 'PGRST116') throw error;
    
    return data;
  },

  // Atualizar o perfil existente
  updateProfile: async (userId, updates) => {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  // Buscar perfis por username (excluindo o usuário logado)
  searchProfilesByUsername: async (username, currentUserId) => {
    if (!username || username.trim() === '') return [];
    
    const { data, error } = await supabase
      .from('profiles')
      .select('id, nome, username, foto_perfil, bio')
      .ilike('username', `%${username}%`)
      .neq('id', currentUserId)
      .limit(10);
      
    if (error) throw error;
    return data;
  }
};
