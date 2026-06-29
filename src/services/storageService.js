import { supabase } from './supabase';

const BUCKET_NAME = 'bookflow-uploads';

export const storageService = {
  // Faz o upload de um arquivo para o Storage
  uploadFile: async (userId, file, folder) => {
    // folder: 'covers' ou 'pdfs'
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${userId}/${folder}/${fileName}`;

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) throw error;

    // Retorna a URL pública
    const { data: publicUrlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl;
  }
};
