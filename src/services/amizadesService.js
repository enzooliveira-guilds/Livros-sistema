import { supabase } from './supabase';

export const amizadesService = {
  // Enviar solicitação de amizade
  sendFriendRequest: async (solicitanteId, destinatarioId) => {
    // Verifica se já existe uma relação
    const { data: existing, error: checkError } = await supabase
      .from('amizades')
      .select('*')
      .or(`and(solicitante_id.eq.${solicitanteId},destinatario_id.eq.${destinatarioId}),and(solicitante_id.eq.${destinatarioId},destinatario_id.eq.${solicitanteId})`)
      .maybeSingle();

    if (existing) {
      if (existing.status === 'pendente') throw new Error('Já existe uma solicitação pendente.');
      if (existing.status === 'aceito') throw new Error('Vocês já são amigos.');
      
      const { data, error } = await supabase
        .from('amizades')
        .update({ status: 'pendente', solicitante_id: solicitanteId, destinatario_id: destinatarioId })
        .eq('id', existing.id)
        .select()
        .single();
      if (error) throw error;
      return data;
    }

    const { data, error } = await supabase
      .from('amizades')
      .insert([{ solicitante_id: solicitanteId, destinatario_id: destinatarioId, status: 'pendente' }])
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  // Buscar solicitações recebidas pendentes
  getPendingRequests: async (userId) => {
    const { data, error } = await supabase
      .from('amizades')
      .select(`
        id,
        created_at,
        solicitante:profiles!amizades_solicitante_id_fkey(id, nome, username, foto_perfil)
      `)
      .eq('destinatario_id', userId)
      .eq('status', 'pendente');
      
    if (error) throw error;
    return data;
  },

  // Aceitar solicitação
  acceptRequest: async (amizadeId, userId) => {
    const { data, error } = await supabase
      .from('amizades')
      .update({ status: 'aceito' })
      .eq('id', amizadeId)
      .eq('destinatario_id', userId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  // Recusar solicitação
  rejectRequest: async (amizadeId, userId) => {
    const { data, error } = await supabase
      .from('amizades')
      .update({ status: 'recusado' })
      .eq('id', amizadeId)
      .eq('destinatario_id', userId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  // Buscar amigos aceitos
  getFriends: async (userId) => {
    const { data, error } = await supabase
      .from('amizades')
      .select(`
        id,
        solicitante_id,
        destinatario_id,
        solicitante:profiles!amizades_solicitante_id_fkey(id, nome, username, foto_perfil),
        destinatario:profiles!amizades_destinatario_id_fkey(id, nome, username, foto_perfil)
      `)
      .or(`solicitante_id.eq.${userId},destinatario_id.eq.${userId}`)
      .eq('status', 'aceito');
      
    if (error) throw error;
    
    return data.map(rel => {
      if (rel.solicitante_id === userId) {
        return { amizade_id: rel.id, amigo: rel.destinatario };
      } else {
        return { amizade_id: rel.id, amigo: rel.solicitante };
      }
    });
  },

  // Remover amizade
  removeFriend: async (amizadeId, userId) => {
    const { error } = await supabase
      .from('amizades')
      .delete()
      .eq('id', amizadeId)
      .or(`solicitante_id.eq.${userId},destinatario_id.eq.${userId}`);
      
    if (error) throw error;
    return true;
  }
};
